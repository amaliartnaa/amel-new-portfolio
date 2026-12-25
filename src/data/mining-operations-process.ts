import type { ProcessStep } from '@/data/project-stories';

// Code comes from the project's SQL Server views and Power BI model.
// Some snippets are trimmed or reformatted, and the server address is hidden.
// The Docker setup follows the original setup scripts, written here as plain commands.
export const miningOperationsProcess: ProcessStep[] = [
  {
    title: 'Run SQL Server on a MacBook',
    body: 'The training guide installs SQL Server inside Windows, so I tried that first in my VMware virtual machine. It failed. My MacBook has an Apple chip, so the virtual machine runs Windows for ARM, while SQL Server 2022 only supports x64 processors. The way around it was Docker. Think of a container as a small, separate box that already has everything SQL Server needs. The platform option tells Docker to run the x64 version on my Mac, and the volume keeps the database safe even if the container is removed.',
    images: [
      {
        src: '/images/projects/stories/mining-docker-setup.svg',
        alt: 'One MacBook running SQL Server 2022 Express in Docker and Power BI Desktop in a Windows virtual machine, connected through port 1433',
        caption:
          'Everything runs on one laptop. SQL Server and Power BI just live in two separate places.',
        width: 800,
        height: 430,
      },
      {
        src: '/images/projects/stories/mining-docker-container.jpg',
        alt: 'Docker Desktop showing the running mining-sqlexpress container, its mssql/server:2022-latest image, and port 1433',
        caption:
          'The container in Docker Desktop. The green dot means it is running, and the AMD64 label marks an image made for x64 processors.',
        width: 1568,
        height: 500,
      },
    ],
    snippets: [
      {
        title: 'Start SQL Server in Docker',
        language: 'bash',
        code: `# sql.env
ACCEPT_EULA=Y
MSSQL_PID=Express
MSSQL_MEMORY_LIMIT_MB=2048
MSSQL_SA_PASSWORD=<your-password>

# Terminal
docker run --platform linux/amd64 \\
  --name mining-sqlexpress \\
  --env-file sql.env \\
  --memory 4g \\
  --restart unless-stopped \\
  -p 127.0.0.1:1433:1433 \\
  -p <mac-address>:1433:1433 \\
  -v mining-sqlexpress-data:/var/opt/mssql \\
  -d mcr.microsoft.com/mssql/server:2022-latest`,
      },
      {
        title: 'Copy the backup into the container',
        language: 'bash',
        code: `docker exec mining-sqlexpress mkdir -p /var/opt/mssql/backup
docker cp MiningTrainingDB.bak mining-sqlexpress:/var/opt/mssql/backup/`,
      },
      {
        title: 'Restore the database',
        language: 'sql',
        code: `-- Lists the logical file names inside the backup
RESTORE FILELISTONLY
FROM DISK = N'/var/opt/mssql/backup/MiningTrainingDB.bak';

RESTORE DATABASE [MiningTrainingDB]
FROM DISK = N'/var/opt/mssql/backup/MiningTrainingDB.bak'
WITH
    MOVE N'MiningTrainingDB'
        TO N'/var/opt/mssql/data/MiningTrainingDB.mdf',
    MOVE N'MiningTrainingDB_log'
        TO N'/var/opt/mssql/data/MiningTrainingDB_log.ldf',
    RECOVERY;`,
      },
    ],
    result:
      'SQL Server 2022 Express running on my Mac, with the training database restored.',
  },
  {
    title: 'Connect Power BI to the container',
    body: 'SSMS and Power BI stayed in the Windows virtual machine, so they had to reach a database that now lives on the Mac. This part can be confusing, because “localhost” inside Windows means Windows itself. Instead, both use the address of the Mac on the private VMware network, followed by port 1433. The sign-in is different from the guide too: SQL Server Authentication instead of Windows Authentication. Power BI then imports the data into the report.',
    snippets: [
      {
        title: 'The connection in Power Query',
        language: 'm',
        code: `Sql.Database(
    "<mac-address>,1433",
    "MiningTrainingDB",
    [CreateNavigationProperties = false]
)`,
      },
    ],
    result:
      'SSMS and Power BI in Windows both read the database that runs in Docker on the Mac.',
  },
  {
    title: 'Get to know the source tables',
    body: 'Before opening Power BI, I spent some time in SQL Server Management Studio just getting to know the data. There are three main tables: load and dump records, cycle times, and equipment shift states. For each one, I looked at the columns, the data types, and which fields could be empty. I wanted to be sure what a single row meant before counting anything.',
    snippets: [
      {
        title: 'Inspect a table',
        language: 'sql',
        code: `EXEC sp_help 'dbo.TrainingDB_LoadDump';`,
      },
    ],
    result:
      '8,180 load and dump rows, 8,179 cycle rows, and 100,325 shift state rows.',
  },
  {
    title: 'Decide which tonnage column to use',
    body: 'The production table has two columns that look like the same thing: Tons and Tonnage. So I put them side by side. Tons was filled in on every row, but its values ran from 0 to 175. Tonnage stayed between 82.78 and 127.69, with only seven values missing. I went with Tonnage, and left those seven as missing. Turning them into zero would have said something the data does not.',
    snippets: [
      {
        title: 'Compare the two columns',
        language: 'sql',
        code: `SELECT
    COUNT_BIG(*) AS TotalRows,
    COUNT_BIG(Tons) AS NonNull_Tons,
    MIN(Tons) AS Min_Tons,
    MAX(Tons) AS Max_Tons,
    COUNT_BIG(Tonnage) AS NonNull_Tonnage,
    MIN(Tonnage) AS Min_Tonnage,
    MAX(Tonnage) AS Max_Tonnage
FROM dbo.TrainingDB_LoadDump;`,
      },
    ],
    result: '8,173 of 8,180 rows have a Tonnage value.',
  },
  {
    title: 'Test whether the cycle time adds up',
    body: 'Think of a haul cycle as one round trip with eight parts, from travelling empty to dumping the load. The table also has a TotalCycleTime column, and I did not want to simply trust it. This query counts the rows I can check, then counts how many of them do not match the sum of their parts.',
    snippets: [
      {
        title: 'Check the total against its parts',
        language: 'sql',
        code: `SELECT
    COUNT_BIG(
        EmptyTravelDuration + QueueLoadTime
        + SpotLoadTime + LoadingTime
        + FullTravelDuration + QueueDumpTime
        + SpotDumpTime + DumpingTime
    ) AS RowsCheckableTotal,
    COUNT_BIG(CASE
        WHEN TotalCycleTime <>
            EmptyTravelDuration + QueueLoadTime
            + SpotLoadTime + LoadingTime
            + FullTravelDuration + QueueDumpTime
            + SpotDumpTime + DumpingTime
        THEN 1
    END) AS TotalMismatchRows
FROM dbo.TrainingDB_CycleTime;`,
      },
    ],
    result:
      '5,270 rows could be checked, with no mismatches. The other rows had at least one missing part.',
  },
  {
    title: 'Create the production view',
    body: 'Once I knew what to watch for, I put the rules into SQL views. That way, the original tables stay untouched and Power BI only reads from the views. The production view is the simplest one. It keeps every column and adds a flag that says whether the tonnage is missing.',
    snippets: [
      {
        title: 'dbo.vw_FactProduction',
        language: 'sql',
        code: `CREATE VIEW dbo.vw_FactProduction
AS
SELECT
    *,
    CASE
        WHEN Tonnage IS NULL THEN 1
        ELSE 0
    END AS IsTonnageMissing
FROM dbo.TrainingDB_LoadDump;`,
      },
    ],
  },
  {
    title: 'Define a valid haul cycle',
    body: 'This is the view I find most interesting. Some cycles had all eight parts, yet their loading time was zero, which makes a cycle look shorter than it was. So I only call a cycle eligible when every part is recorded and the loading time is above zero. As for CROSS APPLY, it works out the completeness check once, so I can reuse the answer without writing the long condition twice.',
    snippets: [
      {
        title: 'dbo.vw_FactCycleTime',
        language: 'sql',
        code: `CREATE VIEW dbo.vw_FactCycleTime
AS
SELECT
    c.*,
    q.HasCompleteComponents,
    CASE
        WHEN c.LoadingTime = 0 THEN 1
        ELSE 0
    END AS IsLoadingTimeZero,
    CASE
        WHEN q.HasCompleteComponents = 1
         AND c.LoadingTime > 0
        THEN 1 ELSE 0
    END AS IsCycleEligible
FROM dbo.TrainingDB_CycleTime AS c
CROSS APPLY (
    VALUES (
        CASE
            WHEN c.EmptyTravelDuration IS NOT NULL
             AND c.QueueLoadTime IS NOT NULL
             AND c.SpotLoadTime IS NOT NULL
             AND c.LoadingTime IS NOT NULL
             AND c.FullTravelDuration IS NOT NULL
             AND c.QueueDumpTime IS NOT NULL
             AND c.SpotDumpTime IS NOT NULL
             AND c.DumpingTime IS NOT NULL
            THEN 1 ELSE 0
        END
    )
) AS q(HasCompleteComponents);`,
      },
    ],
    result:
      '4,797 eligible cycles. The 3,382 excluded rows stay in the view, so they can still be reviewed.',
  },
  {
    title: 'Group equipment time into four categories',
    body: 'The shift state table comes with its own time categories, so I mapped them into the four groups you see in the report: Operating, Delay, Standby, and Down. Counting Repair as Down is my own assumption for this project. I also added Unmapped as a safety net. If a category slipped past me, it would show up there instead of quietly disappearing.',
    snippets: [
      {
        title: 'dbo.vw_FactShiftStates',
        language: 'sql',
        code: `CREATE VIEW dbo.vw_FactShiftStates
AS
SELECT
    *,
    CASE
        WHEN Timecat = 'Operating' THEN 'Operating'
        WHEN Timecat = 'Del.Operating' THEN 'Delay'
        WHEN Timecat = 'Standby' THEN 'Standby'
        WHEN Timecat IN ('Down', 'Repair') THEN 'Down'
        ELSE 'Unmapped'
    END AS DashboardCategory
FROM dbo.TrainingDB_ShiftStates;`,
      },
    ],
  },
  {
    title: 'Calculate reference values in SQL',
    body: 'Before making a single chart, I worked out the main cycle time figures in SQL. Think of them as an answer key: if Power BI later shows a different number, I know something is wrong. The durations are stored in seconds, so I divide them by 60 to get minutes.',
    snippets: [
      {
        title: 'Median and P90 cycle time',
        language: 'sql',
        code: `SELECT DISTINCT
    PERCENTILE_CONT(0.5)
        WITHIN GROUP (ORDER BY TotalCycleTime)
        OVER () / 60.0 AS MedianCycleMinutes,
    PERCENTILE_CONT(0.9)
        WITHIN GROUP (ORDER BY TotalCycleTime)
        OVER () / 60.0 AS P90CycleMinutes
FROM dbo.vw_FactCycleTime
WHERE IsCycleEligible = 1;`,
      },
    ],
    result: 'Median 28.83 minutes and P90 59.78 minutes.',
  },
  {
    title: 'Load the views with Power Query',
    body: 'Now we can move to Power BI. It imports the three views, then Power Query sets the date type and prepares clean keys for material and area. When a material is blank, I label it “(Unassigned)”. Those records still happened, so they should stay visible when someone uses a filter.',
    snippets: [
      {
        title: 'FactProduction (trimmed)',
        language: 'm',
        code: `let
    Source = Sql.Database("<server>", "MiningTrainingDB"),
    Navigation = Source{[Schema="dbo", Item="vw_FactProduction"]}[Data],
    Dates = Table.TransformColumnTypes(
        Navigation, {{"shiftdate", type date}}
    ),
    Materials = Table.AddColumn(
        Dates, "MaterialKey",
        each if [MaterialType] = null or Text.Trim([MaterialType]) = ""
            then "(Unassigned)"
            else Text.Trim([MaterialType]),
        type text
    ),
    Areas = Table.AddColumn(
        Materials, "AreaKey",
        each Text.Upper(Text.Trim([LoadArea])), type text
    )
in
    Areas`,
      },
    ],
  },
  {
    title: 'Build the data model',
    body: 'The three fact tables share the same date, shift, area, and material dimensions through one-to-many relationships. Equipment was the tricky part, because every trip involves two machines: an excavator and a truck. Rather than forcing a relationship to one of them, I left the equipment list disconnected and let the DAX measures apply the selection to the right column.',
    snippets: [
      {
        title: 'Source query for DimEquipment',
        language: 'sql',
        code: `SELECT DISTINCT
    Eqmt AS Equipment,
    CASE
        WHEN unit_type = 'Shovel' THEN 'Excavator'
        ELSE 'Truck'
    END AS Role,
    equipment_type AS Model
FROM dbo.vw_FactShiftStates;`,
      },
    ],
    result:
      '12 relationships, with 16 excavators and 84 trucks in one equipment list.',
  },
  {
    title: 'Write the DAX measures',
    body: 'I started with small measures, then used them to build the bigger ones. Delay Share, for example, takes the delay hours and divides them by all recorded hours under the same filters. Median Cycle Minutes only looks at eligible cycles, and it recognises the machine you select whether it appears as an excavator or a truck.',
    snippets: [
      {
        title: 'Delay Share',
        language: 'dax',
        code: `Delay Hours =
CALCULATE(
    [Recorded Hours],
    FactShiftStates[DashboardCategory] = "Delay"
)

Delay Share =
DIVIDE(
    [Delay Hours],
    CALCULATE(
        [Recorded Hours],
        REMOVEFILTERS(FactShiftStates[DashboardCategory])
    )
)`,
      },
      {
        title: 'Median Cycle Minutes',
        language: 'dax',
        code: `Median Cycle Minutes =
VAR E = VALUES(DimEquipment[Equipment])
VAR F = ISFILTERED(DimEquipment)
RETURN
CALCULATE(
    MEDIANX(
        FILTER(FactCycleTime, FactCycleTime[IsCycleEligible] = 1),
        FactCycleTime[TotalCycleTime] / 60.0
    ),
    KEEPFILTERS(
        FILTER(
            FactCycleTime,
            NOT F
                || FactCycleTime[Excav] IN E
                || FactCycleTime[Truck] IN E
        )
    )
)`,
      },
    ],
  },
  {
    title: 'Rank the causes of delay',
    body: 'A Pareto chart answers a practical question: which causes should we look at first? For that, it needs a running percentage. This measure lists the delay hours for each reason, adds up every reason at least as large as the current one, then divides the sum by the total.',
    snippets: [
      {
        title: 'Cumulative Delay Share',
        language: 'dax',
        code: `Cumulative Delay Share =
VAR V = [Delay Hours]
VAR R =
    ADDCOLUMNS(
        ALLSELECTED(FactShiftStates[Reason]),
        "@H", [Delay Hours]
    )
RETURN
IF(
    V > 0,
    DIVIDE(
        SUMX(FILTER(R, [@H] >= V), [@H]),
        SUMX(R, [@H])
    )
)`,
      },
    ],
    result: 'The two largest causes account for 55% of all delay hours.',
  },
  {
    title: 'Turn the measures into five pages',
    body: 'I arranged the report the way I would explain it to someone, starting wide and then moving closer. Overview shows the whole operation. Equipment, Cycle Time, and Time Usage each take one part of it. Finally, Equipment Detail follows a single machine down to its individual cycle records.',
  },
  {
    title: 'Check the report against SQL',
    body: 'Remember the answer key from step 9? This is where I used it. I compared the report, with no filters applied, against the SQL values. Total trips, eligible cycles, median, P90, and delay share all matched, so I could trust that the measures were not changing the results by accident.',
    result:
      '8,180 trips, 4,797 eligible cycles, a 28.83-minute median, a 59.78-minute P90, and a 3.6% delay share.',
  },
];
