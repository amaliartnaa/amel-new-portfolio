import type { StoryConcepts } from '@/data/project-stories';

// Based on my training notes. The explanations and diagrams are my own.
export const miningOperationsConcepts: StoryConcepts = {
  title: 'The mining terms I learned',
  description:
    'The report uses some words that may sound unfamiliar if you do not work in mining. These are the main ideas I learned during the training, explained in plain words.',
  topics: [
    {
      title: 'Where this data sits in a mine',
      body: 'Mining is a long chain of work, from finding a resource to selling the product. My data covers one link of that chain: loading material and hauling it away. That is why the report talks about excavators, trucks, and trips, and not about exploration or sales.',
      image: {
        src: '/images/projects/stories/mining-value-chain.svg',
        alt: 'Six illustrated stages of mining: explore, plan, drill and blast, load and haul, process, and sell. Load and haul is highlighted as the stage my data covers',
        caption:
          'A simplified chain. After mining, the land also has to be restored, which is called reclamation.',
        width: 800,
        height: 520,
      },
      terms: [
        {
          term: 'Overburden (OB)',
          meaning:
            'Soil and rock that must be removed to reach the valuable material below.',
        },
        {
          term: 'Run of mine (ROM)',
          meaning:
            'Material straight from the mine, before it is crushed or processed.',
        },
        {
          term: 'Tonnage',
          meaning: 'The weight of the material moved, in tonnes.',
        },
        {
          term: 'BCM',
          meaning:
            'Bank cubic metre: the volume of material while it is still in the ground.',
        },
      ],
    },
    {
      title: 'One haul cycle, from empty to empty',
      body: 'A truck repeats the same loop all day: drive to the excavator, get loaded, drive to the dump area, unload, and come back. One full loop is a haul cycle. Its total duration is the cycle time, and splitting it into eight parts shows which part is slow. A long trip may just mean a long road, while a long queue can mean too many trucks for one excavator.',
      image: {
        src: '/images/projects/stories/mining-haul-cycle.svg',
        alt: 'A haul road loop with eight parts. An excavator loads a truck, the loaded truck drives to the dump area, tips its load, and returns empty',
        caption: 'The eight parts that add up to one cycle time.',
        width: 800,
        height: 680,
      },
      terms: [
        {
          term: 'Queueing',
          meaning: 'A truck waits for its turn to load or dump.',
        },
        {
          term: 'Spotting',
          meaning:
            'A truck moves into the right position before loading or dumping.',
        },
        {
          term: 'Hanging time',
          meaning:
            'The other side of queueing: an excavator waits for the next truck.',
        },
        {
          term: 'Productivity',
          meaning: 'Tonnes moved for each hour the machine is operating.',
        },
      ],
    },
    {
      title: 'Not every stopped machine is broken',
      body: 'A machine can stop for many reasons. A mine uses a time usage model to give every hour a category, because each kind of lost time needs a different fix. A broken machine needs a mechanic, while a machine without an operator needs better scheduling. The exact categories differ between sites, so I mapped the ones in my data into four groups.',
      image: {
        src: '/images/projects/stories/mining-time-categories.svg',
        alt: 'Four machine states with their share of recorded hours: a digging excavator for operating at 62.7%, a parked truck at night for standby at 21.9%, a smoking truck for down at 11.8%, and a refueling truck for delay at 3.6%',
        caption:
          'All recorded hours for excavators and trucks, from 7 to 13 June 2025.',
        width: 800,
        height: 716,
      },
      terms: [
        {
          term: 'Availability',
          meaning:
            'The share of scheduled time when a machine is not down. It asks: could it work?',
        },
        {
          term: 'Utilization',
          meaning:
            'The share of available time that is spent operating. It asks: was it used?',
        },
        {
          term: 'MTBF',
          meaning:
            'Mean time between failures: how long a machine usually runs.',
        },
        {
          term: 'MTTR',
          meaning: 'Mean time to repair: how long a repair usually takes.',
        },
      ],
      note: 'Availability, utilization, MTBF, and MTTR came from the training, but they are not in this report. The data shows recorded status hours, not the planned schedule, so I used Operating Share and Delay Share instead.',
    },
  ],
};
