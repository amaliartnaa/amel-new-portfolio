import type { ProjectStory } from '@/data/project-stories';

// Facts come from my internship report, its logbook, and the website
// documentation. The screenshots use test
// data. Names, links to internal systems, and company data are left out.
export const satoriaCareerStory: ProjectStory = {
  slug: 'satoria-career',
  sectionLabels: {
    overview: 'The beginning',
    process: 'The journey',
    decisions: 'How it works',
    gallery: 'The people',
  },
  overviewTitle: 'My very first internship',
  nextStepsTitle: 'What I would still like to improve',
  intro:
    'Four months, one recruitment website, and a lot of firsts. This is the story of my first internship, and how happy I was to be there.',
  context: 'First internship · IT Division, Satoria Group',
  scope: '4 August – 4 December 2025 · Surabaya, on-site',
  focus: 'Full-stack development · Candidate & HR features',
  featuredTech: ['Next.js', 'TypeScript', 'Laravel'],
  processTitle: 'Four months, from the first day to the last',
  decisionsTitle: 'How the website works for candidates and HR',
  galleryTitle: 'With my fellow interns',
  takeawaysTitle: 'What my first internship gave me',
  overview: [
    'This was my very first internship, and I was really, really happy to get it. Until then, most of what I knew about working in a company came from other people’s stories. In August 2025, I finally had my own.',
    'I joined the IT Division of Satoria Group in Surabaya, a company that works in several industries, including pharmaceuticals, agriculture, property, and snacks. I came to the office from Monday to Friday, from eight in the morning until five in the afternoon, together with the other interns.',
    'My main project was the Satoria Career Website, a place where people can look for a job at Satoria and where the HR team can follow every applicant until the final decision. But the internship did not start there. It started with learning how the company works, and with a poster.',
  ],
  process: [
    {
      title: 'August: Learn, adapt, and meet my project',
      body: 'The first week was about introductions: to the people in IT, and to the systems they had built or were still building, from sales and attendance to human resources. We also prepared our laptops with Laravel, XAMPP, Docker, and a database. Then came our first assignment: study the Sales Force Automation system, the application used by the sales team, and explain it back to the IT staff on Friday. It was a good way to start. You only notice what you do not understand when you have to explain it to someone.\n\nIn the second week, I studied a sales dataset and joined meetings with the pharmaceutical team about their sales dashboard. After that, each intern received a project. Mine was about digital batch records, but it was not ready to start yet. So another intern and I made a poster about cyber security awareness instead. We revised it for several days, and at the end of the week it was shared with employees across Satoria. It was not code, but it was the first thing I made there that other people really saw.\n\nOn August 25, I was given a new project: the Satoria Career Website. It was a project of the IT Division, with HR as one of its users. I looked at the career pages of other manufacturing companies first, then set up the frontend with Next.js and TypeScript. The navigation bar and the footer came first. After that, HR gave us an example of their application form, and I began turning it into a form on the website.',
      images: [
        {
          src: '/images/projects/stories/satoria-presentation.webp',
          alt: 'A presentation in a meeting room, with a slide about discount settings on the screen and several people listening',
          caption: 'Explaining a system we had just learned',
          width: 1200,
          height: 1600,
          print: true,
        },
        {
          src: '/images/projects/stories/satoria-independence.webp',
          alt: 'Eleven people standing in a row under red and white flags and balloons, many of them with their thumbs up',
          caption: 'Celebrating Indonesia’s Independence Day',
          width: 1204,
          height: 1600,
          print: true,
        },
      ],
    },
    {
      imageGrid: true,
      title: 'September: Build the side that candidates see',
      body: 'Most of September was about the candidate. I built the list of open positions and the detail page, connected them to the backend, and added search, sorting, and pagination. In the same weeks, I also worked on an overtime request form in the company’s HR system with Laravel. Then the flow changed: candidates now needed an account before they could apply. That meant new pages for registering and logging in, plus email verification. Changing the plan in the middle of the work was new for me, and I learned that it is a normal part of building something for real users.',
      images: [
        {
          src: '/images/projects/stories/satoria-web-register.jpg',
          alt: 'Register page with fields for name, email, and password',
          caption: 'The register page. New accounts are confirmed by email.',
          width: 1920,
          height: 912,
        },
        {
          src: '/images/projects/stories/satoria-web-profile.jpg',
          alt: 'Profile form with five steps, starting with personal identity',
          caption:
            'The profile form, split into five steps so it feels lighter to fill in.',
          width: 1846,
          height: 1150,
        },
        {
          src: '/images/projects/stories/satoria-web-jobs.jpg',
          alt: 'Job search page with a search bar, filters, and two open positions',
          caption: 'Open positions, with search, filters, and sorting.',
          width: 1920,
          height: 908,
        },
        {
          src: '/images/projects/stories/satoria-web-applications.jpg',
          alt: 'Application history with one position marked as Applied',
          caption:
            'The application history, where candidates follow their status.',
          width: 1888,
          height: 906,
        },
        {
          src: '/images/projects/stories/satoria-discussion.webp',
          alt: 'Three people working on laptops in a meeting room while a form from the HR system is projected on the wall',
          caption: 'One form, many details to discuss',
          width: 1600,
          height: 900,
          print: true,
        },
      ],
      result:
        'On September 25, we went to the factory in Pasuruan and showed our progress to the HR team there.',
    },
    {
      imageGrid: true,
      title: 'October: Build the side that HR uses',
      body: 'In October, I moved to the other side of the desk. HR needed to see who applied for each position, open a candidate’s profile and CV, and move them from “Applied” to “Shortlisted”. After that came the evaluation page, where HR can schedule each test and record the result, and a connection to the psychological test website. This month was also full of testing. Many days in my logbook simply say “fixing bugs”, and that is honestly what the work looked like.',
      images: [
        {
          src: '/images/projects/stories/satoria-web-positions.jpg',
          alt: 'HR page listing open positions with the number of applicants',
          caption: 'HR starts from the list of positions.',
          width: 1920,
          height: 906,
        },
        {
          src: '/images/projects/stories/satoria-web-candidate.jpg',
          alt: 'Panel with the details of a sample candidate over the list of applicants',
          caption: 'A candidate’s details open at the side, using sample data.',
          width: 1917,
          height: 908,
        },
        {
          src: '/images/projects/stories/satoria-web-schedule.webp',
          alt: 'Evaluation panel with the schedule of a psychological test',
          caption: 'Setting the schedule for a psychological test.',
          width: 1891,
          height: 860,
        },
      ],
    },
    {
      imageGrid: true,
      title: 'November: Demo, listen, improve, repeat',
      body: 'By November, the website was ready to be tried by the people it was made for. We demonstrated it to the IT manager and visited the factory in Pasuruan again. Every demo brought new ideas. HR wanted to ask candidates a few questions before they apply, so it would be easier to find the most suitable ones. I added the questions, the filter, and a history page that records what HR has done. I also finished the last step: accepting or rejecting a candidate. When someone is accepted, their data continues to the company’s HR system, so nobody has to type it again.',
      images: [
        {
          src: '/images/projects/stories/satoria-web-question.jpg',
          alt: 'A pop-up question asking whether the candidate has more than five years of experience',
          caption: 'A short question before applying.',
          width: 1895,
          height: 905,
        },
        {
          src: '/images/projects/stories/satoria-web-filter.jpg',
          alt: 'Filter window with education, language, and experience options',
          caption: 'The answers become filters for HR.',
          width: 1901,
          height: 903,
        },
        {
          src: '/images/projects/stories/satoria-web-final.jpg',
          alt: 'Final status form with the status Accepted and a joining date',
          caption: 'The final status: accepted, with a joining date.',
          width: 832,
          height: 488,
        },
        {
          src: '/images/projects/stories/satoria-web-history.webp',
          alt: 'HR history page listing evaluations by date, step, and candidate',
          caption: 'The history of what HR has done, filled with test data.',
          width: 1920,
          height: 1100,
        },
        {
          src: '/images/projects/stories/satoria-meeting.webp',
          alt: 'People sitting around a long wooden table with laptops, in a room with brick walls and whiteboards',
          caption: 'Laptops open, feedback coming in',
          width: 1600,
          height: 1200,
          print: true,
        },
      ],
    },
    {
      title: 'The last days: Present, document, and say goodbye',
      body: 'On November 28, after practicing with the IT staff, we presented our projects to the management. The final days were for cleaning up the code, fixing the last bugs, and writing the documentation, so that the next person can understand how everything works. On December 4, we closed the internship with a photo together. Four months had felt long in August. In December, they felt very short.',
      images: [
        {
          src: '/images/projects/stories/satoria-team.webp',
          alt: 'Eleven people posing playfully in the Satoria Group lobby, decorated for Christmas',
          caption: 'Thank you, Satoria!',
          width: 1200,
          height: 1600,
          print: true,
        },
      ],
      result:
        'I finished the internship with a final supervisor evaluation of 91 out of 100.',
    },
  ],
  decisions: [
    {
      title: 'Fill in the profile once, then apply',
      body: 'A candidate creates an account, confirms the email, and completes a profile before applying. The same profile is used for every application, so there is no need to write everything again for each position. The application history shows the status of each one.',
    },
    {
      title: 'Positions first, people second',
      body: 'HR begins with a list of positions and the number of applicants for each. After choosing a position, they can filter the candidates, read a profile, and open a CV without leaving the page.',
    },
    {
      title: 'Stages that can bend',
      body: 'Every position can have different stages, such as interviews, psychological tests, or written tests. HR does not have to follow them in order, can skip one, or repeat one. Real recruitment is not always a straight line, so the website does not force it to be.',
    },
    {
      title: 'Invitations without leaving the website',
      body: 'HR can set the schedule for a stage and send the invitation by email. For the psychological test, the website can also create the link and send it to the candidate.',
    },
    {
      title: 'A final decision that stays final',
      body: 'Once HR locks the final status, the evaluation and the schedule can no longer be changed. For an accepted candidate, HR also enters the joining date, and the data continues to the HR system.',
    },
  ],
  gallery: [
    {
      src: '/images/projects/stories/satoria-lunch.webp',
      alt: 'My fellow interns and I at a lunch table in the office canteen',
      caption: 'Lunch with my fellow interns',
      width: 1280,
      height: 960,
      print: true,
    },
    {
      src: '/images/projects/stories/satoria-selfie.webp',
      alt: 'A selfie of my fellow interns and me in batik, in front of the Satoria Group sign',
      caption: 'Batik day with the interns',
      width: 900,
      height: 1600,
      print: true,
    },
    {
      src: '/images/projects/stories/satoria-canteen.webp',
      alt: 'Three of my fellow interns and I smiling over our lunch trays in the canteen',
      caption: 'Another lunch together',
      width: 1600,
      height: 900,
      print: true,
    },
    {
      src: '/images/projects/stories/satoria-sleepy.webp',
      alt: 'My fellow interns and I posing as if asleep at a restaurant table, at our dinner to mark the end of the internship',
      caption: 'Dinner to celebrate finishing our internship',
      width: 900,
      height: 1600,
      print: true,
    },
  ],
  takeaways: [
    'On campus, a project is finished when it is submitted. Here, the work became more interesting after I showed it to someone. HR used the website in ways I had not thought of, and their feedback made it better every time.',
    'I learned to work on both the frontend and the backend, to share code with a team through Git, and to explain technical things to people who do not write code. I also learned to ask questions earlier, because a short conversation can save days of work.',
    'Most of all, I am grateful. To my mentors, who guided me patiently, to the IT and HR teams, who trusted interns with real work, and to the other interns, who made ordinary days fun. It was my first internship, and I could not have asked for a happier place to begin.',
  ],
  nextSteps: [
    'Add automated tests. Most of our testing was done by hand, and the same bugs could be caught much earlier.',
    'Agree on the full flow with HR before building, so changes such as adding user accounts come up sooner.',
    'Write the documentation little by little during the project, not only in the last week.',
  ],
};
