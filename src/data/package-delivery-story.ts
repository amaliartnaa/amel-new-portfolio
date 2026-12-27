import type { ProjectStory } from '@/data/project-stories';

// Facts come from the package-delivery-information-system repository. Snippets
// are trimmed, and their comments are translated from Indonesian. The terminal
// images show real output from running the program with sample data.
export const packageDeliveryStory: ProjectStory = {
  slug: 'package-delivery',
  intro:
    'Is the direct road always the shortest one? This Java program answers that question for packages traveling across Java, the island, with a graph, a tree, and a few careful rules.',
  context: 'Team project · Algorithms and Data Structures course, ITS',
  scope: 'Routes, locations, package rules & delivery summary',
  focus: 'Java · Dijkstra’s algorithm · Binary search tree',
  featuredTech: ['Java', 'Graph', 'Dijkstra’s Algorithm', 'Binary Search Tree'],
  processTitle: 'How a package finds its way',
  decisionsTitle: 'The choices behind the program',
  galleryTitle: 'When the answer is no',
  takeawaysTitle: 'What the course taught me, and what I would improve',
  overview: [
    'This was the final project for my Algorithms and Data Structures course, written with my team in November and December 2024. Graphs and trees are usually drawn as circles and lines on paper. Here, we gave them a job: helping a delivery service.',
    'The program runs in the terminal and speaks Indonesian. It has two modes. The first one processes a delivery: it asks for the sender, the receiver, and the package, then works out the distance, the available services, and the estimated time. The second one lets you look through locations in Java and search for one of them.',
    'There is no website and no database behind it. Everything is plain Java, so the data structures are easy to see, and nothing hides how they work.',
  ],
  studied: {
    title: 'The data structures and algorithms behind it',
    description:
      'The real subject of this project is not packages, but how to store data and how to work through it. These are the ideas I practiced, and the job each of them does in the program.',
    topics: [
      {
        title: 'Graph',
        body: 'Points connected by lines, where every line can carry a number. I learned to store one as an adjacency list, so each point only remembers its own neighbors.',
        usedFor: 'seven cities, connected by their distances.',
      },
      {
        title: 'Dijkstra’s algorithm',
        body: 'A way to find the shortest path by always continuing from the nearest point so far. The lesson is that the direct line is not always the shortest one.',
        usedFor: 'the distance between the sender and the receiver.',
      },
      {
        title: 'Priority queue',
        body: 'A line where the most important item is served first, not the one that arrived first. Without it, Dijkstra would have to look for the nearest city again in every round.',
        usedFor: 'choosing which city to visit next.',
      },
      {
        title: 'Binary search tree',
        body: 'Smaller values go left, bigger values go right, so the data is ordered from the moment it is added. The order of adding also matters: it decides the shape of the tree.',
        usedFor: 'ten locations, sorted by province, city, and district.',
      },
      {
        title: 'Recursion and tree traversal',
        body: 'A function that calls itself on a smaller part of the problem. Visiting the left side, the node, and then the right side is called in-order traversal, and it reads a search tree in sorted order.',
        usedFor: 'adding a location and searching for one.',
      },
      {
        title: 'Hash map',
        body: 'It finds a value directly from its key, instead of checking the items one by one. It does not keep any order, which is why it does not replace the tree.',
        usedFor: 'finding a city by its name, and holding the graph itself.',
      },
    ],
  },
  process: [
    {
      title: 'Put the cities in a text file',
      body: 'The program knows seven cities: Surabaya, Malang, Yogyakarta, Semarang, Cirebon, Bandung, and Jakarta. They live in a simple text file. Each line holds one city, its address details, and its distance to the other cities, separated by a vertical bar. To add a city, you add a line, without touching the code that finds the route.',
      snippets: [
        {
          title: 'One line of locations.txt, split into its parts',
          language: 'java',
          code: `// Surabaya|Jawa Timur|Tegalsari|Keputran|60265|Malang:90,Yogyakarta:330,...
String[] parts = line.split("\\\\|");

String city = parts[0].trim();
String province = parts[1].trim();
String postalCode = parts[4].trim();
String distanceData = parts[5].trim();`,
        },
      ],
    },
    {
      title: 'Turn the cities into a graph',
      body: 'A graph is a set of points connected by lines. In our case, each point is a city, and each line is a road with a distance in kilometers. The program stores it as an adjacency list, which means every city keeps a list of its neighbors and how far away they are. A road works in both directions, so each distance is saved twice: once for each city.',
      snippets: [
        {
          title: 'Saving a road in both directions',
          language: 'java',
          code: `for (String distance : distanceParts) {
    String[] distInfo = distance.split(":");
    String neighborCity = distInfo[0].trim();
    int distanceValue = Integer.parseInt(distInfo[1].trim());
    neighbors.put(neighborCity, distanceValue);

    // Add the way back too
    adjacencyList.putIfAbsent(neighborCity, new HashMap<>());
    adjacencyList.get(neighborCity).put(city, distanceValue);
}`,
        },
      ],
    },
    {
      title: 'Find the shortest route with Dijkstra',
      body: 'Dijkstra’s algorithm starts from one city and assumes that every other city is infinitely far away. Then it visits the nearest city first and asks a simple question: is it shorter to go through here? If the answer is yes, the distance is updated. It repeats this until no shorter way is left. A priority queue helps by keeping the nearest city at the front of the line.',
      images: [
        {
          src: '/images/projects/stories/package-delivery-graph.webp',
          alt: 'Map of seven cities as a graph, with the route Surabaya, Semarang, Jakarta highlighted at 738 km against a direct distance of 782 km',
          caption:
            'A diagram I made from the distances in our file. Some roads are left out to keep it readable.',
          width: 1600,
          height: 720,
        },
      ],
      snippets: [
        {
          title: 'The heart of Dijkstra’s algorithm',
          language: 'java',
          code: `distances.put(start, 0);
pq.add(start);

while (!pq.isEmpty()) {
    String currentCity = pq.poll();
    int currentDistance = distances.get(currentCity);

    for (Map.Entry<String, Integer> neighbor : adjacencyList.get(currentCity).entrySet()) {
        String neighborCity = neighbor.getKey();
        int newDistance = currentDistance + neighbor.getValue();

        // Found a shorter way? Update the distance
        if (newDistance < distances.get(neighborCity)) {
            distances.put(neighborCity, newDistance);
            pq.add(neighborCity);
        }
    }
}`,
        },
      ],
      result:
        'From Surabaya to Jakarta, our data says 782 km directly. Through Semarang, it is 300 + 438 = 738 km. The program finds the shorter one.',
    },
    {
      title: 'Ask about the sender, the receiver, and the package',
      body: 'The delivery starts with questions: who sends it, who receives it, from which city, and to which city. If a city is not in the file, the program says so and stops. It also stops when the package is declared illegal, or when the weight is not above 0 and up to 50 kg. It is better to refuse early than to calculate a route for a package that cannot be sent.',
      images: [
        {
          src: '/images/projects/stories/package-delivery-input.webp',
          alt: 'Terminal showing the questions about sender, receiver, weight, and package contents, answered with sample data',
          caption: 'The questions of the program, answered with sample data.',
          width: 1100,
          height: 680,
        },
      ],
      snippets: [
        {
          title: 'Checking the weight',
          language: 'java',
          code: `public static boolean validateWeight(double weight) {
    if (weight <= 0 || weight > 50) {
        // "Package weight is not valid (0 - 50 kg)."
        System.out.println("Berat paket tidak valid (0 - 50 kg).");
        return false;
    }
    return true;
}`,
        },
      ],
    },
    {
      title: 'Offer only the services that are allowed',
      body: 'There are three services: Kargo (cargo), Reguler (regular), and Express. Not every package may use all of them. If it contains a battery or liquid, Express is removed from the list, and the program explains why. A fragile package can still use every service, but it gets a warning. If someone types a service that is not on the list, the program asks again.',
      images: [
        {
          src: '/images/projects/stories/package-delivery-rules.png',
          alt: 'Terminal showing Express removed for a package with liquid and a battery, and the program asking again after Express is typed',
          caption:
            'This package contains liquid and a battery, so Express is refused even when it is typed.',
          width: 1200,
          height: 440,
        },
      ],
      snippets: [
        {
          title: 'Removing Express from the list',
          language: 'java',
          code: `if (containsBattery || isLiquid) {
    availableServices.remove("Express");
}
if (isFragile) {
    System.out.println("Paket rentan pecah."); // "This package is fragile."
}`,
        },
      ],
    },
    {
      title: 'Estimate the time and save the summary',
      body: 'The estimate depends on the distance and the service. Under 500 km, Express takes one day, Kargo two, and Reguler three. For longer trips, the number of days goes up. At the end, the program prints a summary and saves the same summary to a text file, so there is something to keep after the terminal is closed.',
      images: [
        {
          src: '/images/projects/stories/package-delivery-result.png',
          alt: 'Delivery summary from Surabaya to Jakarta: 738 km, Express, two days, saved to delivery_summary.txt',
          caption: 'The summary of a delivery from Surabaya to Jakarta.',
          width: 1100,
          height: 540,
        },
      ],
      snippets: [
        {
          title: 'From distance to days',
          language: 'java',
          code: `switch (service) {
    case "Kargo":
        estimatedDays = distance < 500 ? 2 : distance < 1000 ? 3 : 5;
        break;
    case "Reguler":
        estimatedDays = distance < 500 ? 3 : distance < 1000 ? 5 : 7;
        break;
    case "Express":
        estimatedDays = distance < 500 ? 1 : 2;
        break;
}`,
        },
      ],
    },
    {
      title: 'Grow a tree of locations',
      body: 'The second mode uses a binary search tree. Every location is a node, and each node can have a smaller one on its left and a bigger one on its right. “Smaller” here means earlier in the alphabet. The program compares the province first, then the city, then the district. The first location that goes in becomes the root, and the others find their place below it.',
      images: [
        {
          src: '/images/projects/stories/package-delivery-bst.webp',
          alt: 'Diagram of the binary search tree with Cibeunying as the root and nine other districts below it',
          caption:
            'A diagram I made of our tree, using the same rules and the same order as the code. Cibeunying went in first, so it is the root.',
          width: 1600,
          height: 760,
        },
      ],
      snippets: [
        {
          title: 'Smaller goes left, bigger goes right',
          language: 'java',
          code: `int compare = compareLocation(provinsi, kota, kecamatan,
        node.provinsi, node.kota, node.kecamatan);

if (compare < 0) {
    node.kiri = addLocation(node.kiri, provinsi, kota, kecamatan, kodePos);
} else if (compare > 0) {
    node.kanan = addLocation(node.kanan, provinsi, kota, kecamatan, kodePos);
}
return node;`,
        },
      ],
    },
    {
      title: 'Show the locations, or search for one',
      body: 'From the tree, the program can print every location, grouped by province, city, and district with its postal code. It can also search. You may type a province, a city, or a district, and upper or lower case does not matter. The search uses an in-order traversal: look at the left side, then the node itself, then the right side. That way, the results come out in alphabetical order.',
      images: [
        {
          src: '/images/projects/stories/package-delivery-tree.webp',
          alt: 'Terminal listing locations in Java grouped by province, city, and district with postal codes',
          caption: 'All locations, already in order.',
          width: 1000,
          height: 860,
        },
        {
          src: '/images/projects/stories/package-delivery-search.png',
          alt: 'Terminal showing a search for Surabaya with two results, Gubeng and Kenjeran',
          caption: 'Searching for Surabaya finds two districts.',
          width: 1400,
          height: 440,
        },
      ],
      snippets: [
        {
          title: 'Left, the node itself, then right',
          language: 'java',
          code: `found |= searchInorder(node.kiri, keyword);

if (node.provinsi.equalsIgnoreCase(keyword) ||
        node.kota.equalsIgnoreCase(keyword) ||
        node.kecamatan.equalsIgnoreCase(keyword)) {
    // Print the location
    found = true;
}

found |= searchInorder(node.kanan, keyword);`,
        },
      ],
    },
  ],
  decisions: [
    {
      title: 'A graph for roads, a tree for places',
      body: 'Roads can connect any city to any other city, and that is what a graph is good at. Places have an order that can be sorted, and that suits a tree. Each structure got the job that fits its shape.',
    },
    {
      title: 'An adjacency list for the map',
      body: 'Every city only keeps its own neighbors. When Dijkstra visits a city, the next options are right there, together with their distances.',
    },
    {
      title: 'One class for one job',
      body: 'The graph, the tree, the package rules, the questions, and the file export each have their own class. When a rule about packages changes, the code for the route can stay as it is.',
    },
  ],
  gallery: [
    {
      src: '/images/projects/stories/package-delivery-rejected.png',
      alt: 'Two terminal windows: a package refused because it is illegal, and a package refused because it weighs 75 kg',
      caption:
        'An illegal package on the left, and a 75 kg package on the right. Both stop before any route is calculated.',
      width: 1500,
      height: 400,
    },
  ],
  takeaways: [
    'The main thing I take from this project is that choosing a data structure is already half of the solution. The same city data can sit in a list, a map, a tree, or a graph, and each choice makes some questions easy and others hard.',
    'It also made efficiency easier to picture. Our tree holds ten locations but is seven levels deep, because its shape follows the order in which they were added. A balanced tree would need only four levels. With ten locations, nobody notices. With a million, everybody would.',
    'The Surabaya to Jakarta route is a small example, but it shows why the algorithm matters: the direct number in the data was not the shortest one, and the program could tell.',
    'Reading the code again for this page, I also noticed a few gaps. The tree keeps locations in order, but the search still visits every node, so it does not use the biggest advantage of a tree. The weight is checked but does not affect which services are offered. And the distance between Semarang and Cirebon is written as 228 km on one line of the file and 240 km on another, so the last one that is read wins.',
    'The terminal images on this page are new. I ran the original program again with sample names and addresses.',
  ],
  nextSteps: [
    'Show the cities along the route, not only the total distance.',
    'Search the tree by province and city, so it can skip the branches that cannot match.',
    'Use the weight to suggest a service and calculate a price.',
    'Check the distances for lines that disagree, and accept city names in any letter case.',
  ],
};
