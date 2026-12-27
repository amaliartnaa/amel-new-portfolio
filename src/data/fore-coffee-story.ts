import type { ProjectStory } from '@/data/project-stories';

// Facts come from the uts-pweb repository and from running the page. The form
// and the mobile menu were tested before their problems were described here.
export const foreCoffeeStory: ProjectStory = {
  slug: 'fore-coffee',
  intro:
    'One page, one coffee brand, and the basics of the web: HTML for the structure, CSS for the look, and JavaScript for the parts that respond.',
  context: 'Individual project · Web Programming course, ITS',
  scope: 'Layout, styling, responsive design & form validation',
  focus: 'HTML · CSS · JavaScript · Bootstrap',
  featuredTech: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
  processTitle: 'Building the page, section by section',
  decisionsTitle: 'The choices behind the page',
  galleryTitle: 'The same page on a smaller screen',
  takeawaysTitle: 'What the course taught me, and what I would improve',
  overview: [
    'This was my midterm evaluation for the Web Programming course. I chose Fore Coffee, an Indonesian coffee brand, and made a landing page for it: a single page that introduces the brand, shows the menu, and gives visitors a way to get in touch.',
    'The first commit was on October 9, 2023, and the final one on October 22. In between, the page grew piece by piece, from a short HTML file to seven sections with their own styles and a form that checks its input.',
    'There is no framework like React here, and no server behind it. It is three files, one for each language, plus a folder of images. It is a class exercise and not the official Fore Coffee website. The brand and its logo belong to Fore Coffee.',
  ],
  studied: {
    title: 'The web basics behind it',
    description:
      'Before frameworks, there are three languages that every browser understands. These are the ideas I practiced, and where each of them appears on the page.',
    topics: [
      {
        title: 'HTML structure',
        body: 'HTML says what each part of a page is: a navigation bar, a heading, a form, a footer. Giving a section an id also gives it an address that a link can jump to.',
        usedFor: 'seven sections and the menu links that lead to them.',
      },
      {
        title: 'CSS styling',
        body: 'CSS decides how those parts look: colors, spacing, sizes, and small movements. A few colors used again and again can make separate sections feel like one page.',
        usedFor: 'the green, olive, and cream colors, and the hover effects.',
      },
      {
        title: 'Bootstrap grid',
        body: 'Bootstrap divides a row into twelve columns. You say how many columns each part takes, and it places them side by side or stacks them when the screen is small.',
        usedFor: 'the menu, the partners, the team, and the contact section.',
      },
      {
        title: 'Responsive design',
        body: 'Media queries apply different styles at different screen widths, so one page can serve a laptop, a tablet, and a phone.',
        usedFor: 'separate text and image sizes for phones and tablets.',
      },
      {
        title: 'JavaScript and the DOM',
        body: 'JavaScript can read what someone types into the page and react to it, without loading the page again.',
        usedFor: 'checking the contact form before it is submitted.',
      },
      {
        title: 'Regular expressions',
        body: 'A regular expression describes the shape of a text. It can tell whether something looks like an email address, but not whether the address really exists.',
        usedFor: 'checking the format of the email address.',
      },
    ],
  },
  process: [
    {
      title: 'Start with a way to move around',
      body: 'The page is long, so the navigation bar comes first. It stays at the top while you scroll, and every link points to the id of a section. Clicking “Menu” does not open a new page. It moves you to the menu on the same page.',
      snippets: [
        {
          title: 'A link and the section it points to',
          language: 'html',
          code: `<li class="nav-item">
    <a href="#menu" class="nav-link">Menu</a>
</li>

<div id="menu" class="menu">
    ...
</div>`,
        },
        {
          title: 'Keeping the bar at the top',
          language: 'css',
          code: `.navbar {
    position: sticky;
    top: 0;
    z-index: 9999;
}`,
        },
      ],
    },
    {
      title: 'Make a first impression, then tell the story',
      body: 'The opening section has one big sentence, “Grind The Essentials”, next to a cup of latte. Below it, the About section explains where the name comes from and what the tagline means. The dark green is used for the main headings, with olive for smaller ones and cream for the background, so the page keeps the feeling of the brand.',
      images: [
        {
          src: '/images/projects/stories/fore-coffee-story.webp',
          alt: 'Our Story section with a photo of a coffee shop on the left and text about the brand on the right',
          caption:
            'The About section: a photo on one side, the story on the other.',
          width: 1280,
          height: 780,
        },
      ],
    },
    {
      title: 'Put the drinks in a grid',
      body: 'The menu shows six drinks, each with a photo, a price, and a short description. Every row has two drinks. In Bootstrap’s twelve columns, a photo takes two and a description takes four, so two drinks fill the row exactly. On a phone, everything stacks into a single column.',
      images: [
        {
          src: '/images/projects/stories/fore-coffee-menu.webp',
          alt: 'Our Menu section with six iced coffee drinks in two columns, each with a price and a description',
          caption: 'Six drinks, two in each row.',
          width: 1280,
          height: 820,
        },
      ],
      snippets: [
        {
          title: 'One drink: 2 columns + 4 columns',
          language: 'html',
          code: `<div class="col-md-2">
    <div class="menu-item">
        <img src="img/nutty-oat.jpeg" alt="Nutty Oat Latte">
    </div>
</div>
<div class="col-md-4">
    <div class="menu-description">
        <h6>Nutty Oat Latte</h6>
        <p><strong>Price:</strong> Rp 39.000</p>
        ...
    </div>
</div>`,
        },
      ],
    },
    {
      title: 'Show the people and partners around the brand',
      body: 'The Collaboration section has eleven cards of brands and people that worked with Fore Coffee. After that come three testimonials and three members of the team. The collaboration and team cards grow a little when the cursor is over them. It is a small effect, made with two lines of CSS, but it makes the page feel less still.',
      images: [
        {
          src: '/images/projects/stories/fore-coffee-collaboration.webp',
          alt: 'Collaboration section with a grid of partner cards',
          caption: 'The collaboration cards. Each one grows slightly on hover.',
          width: 1280,
          height: 1070,
        },
      ],
      snippets: [
        {
          title: 'The hover effect',
          language: 'css',
          code: `.collaboration .container img {
    transition: 0.3s;
}

.collaboration .container img:hover {
    transform: scale(1.1);
}`,
        },
      ],
    },
    {
      title: 'Check the form before it is sent',
      body: 'The last section has the contact information on the left and a form on the right. When someone presses “Send”, a JavaScript function runs first. If the name or email is empty, or the email does not look like one, it shows a message, moves the cursor to that field, and stops the form. The form itself is a front-end exercise: there is no server to receive the message.',
      images: [
        {
          src: '/images/projects/stories/fore-coffee-contact.png',
          alt: 'Contact section with a green information card and a form with name, email, subject, and message',
          caption: 'The contact section, with the form that checks its input.',
          width: 1280,
          height: 700,
        },
      ],
      snippets: [
        {
          title: 'Checking the email',
          language: 'js',
          code: `if (!isValidEmail(email.value)) {
    // "The email address is not valid!"
    alert("Alamat Email tidak valid!");
    email.focus();
    return false;
}

function isValidEmail(email) {
    var emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,4}$/;
    return emailPattern.test(email);
}`,
        },
      ],
    },
    {
      title: 'Make it fit smaller screens',
      body: 'A headline of 110 pixels looks great on a laptop and far too big on a phone. Two media queries take care of that: one for phones, up to 767 pixels wide, and one for tablets, from 768 to 991 pixels. They change the text sizes, let the photos fill the width, and adjust the spacing.',
      snippets: [
        {
          title: 'A smaller headline for phones',
          language: 'css',
          code: `@media (max-width: 767px) {
    .home h1 {
        font-size: 40px;
        margin-top: 50px;
        text-align: center;
    }

    .menu-item img {
        width: 100%;
    }
}`,
        },
      ],
    },
    {
      title: 'Put it online',
      body: 'The page is published with GitHub Pages, straight from the repository. Since it is only HTML, CSS, JavaScript, and images, it needs no build step. It is still online, so you can open it and scroll through it yourself.',
    },
  ],
  decisions: [
    {
      title: 'One page instead of many',
      body: 'Everything about the brand can be read in one scroll, and the navigation bar is there for anyone who wants to jump ahead.',
    },
    {
      title: 'Bootstrap for the layout, my own CSS for the look',
      body: 'Bootstrap handles the columns and the navigation bar. The colors, the big headings, and the hover effects are in my own stylesheet, so the page does not look like a default template.',
    },
    {
      title: 'One file for each language',
      body: 'Structure, style, and behavior are kept apart. When a color needs to change, there is only one place to look.',
    },
  ],
  gallery: [
    {
      src: '/images/projects/stories/fore-coffee-mobile.webp',
      alt: 'Three phone screens showing the opening section, the brand story, and the drink menu',
      caption:
        'The opening, the story, and the menu at phone size. The columns become a single one.',
      width: 1440,
      height: 960,
    },
  ],
  takeaways: [
    'This project is where the three languages come together: HTML says what is there, CSS says how it looks, and JavaScript says what happens. The frameworks I use now still produce these same three things in the end.',
    'I tested the page again for this story and found mistakes I had missed. An empty subject passes the form, because I wrote one equals sign, which sets a value, where I needed two, which compare. An empty message passes too, because the code checks the field itself and not the text inside it.',
    'The email check also accepts only two to four letters after the last dot. That means it refuses hello@fore.coffee, the very address written on the page.',
    'On a phone, the menu button does not open anything. My own rule hides the menu at that size, and it wins over Bootstrap’s rule because it is loaded later. It is a good reminder that a page should be clicked through, not only looked at.',
  ],
  nextSteps: [
    'Fix the checks for the subject, the message, and longer email endings.',
    'Make the menu button work on phones, and keep the “Grind The Essentials” heading inside the screen.',
    'Show messages next to each field instead of in a pop-up.',
    'Describe every image in its alt text, so the page also works for people who use a screen reader.',
  ],
};
