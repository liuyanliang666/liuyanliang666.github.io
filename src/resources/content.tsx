import { EmailLink } from "@/components/EmailLink";
import type { About, Home, Person, Social, Work } from "@/types";

const person: Person = {
  name: "Yanliang Liu",
  role: "Computer Science Student",
  tagline: ["Computer Science Undergraduate", "East China Normal University"],
  avatar: "/images/avatar.jpg",
  email: "10245102496@stu.ecnu.edu.cn",
  location: "Shanghai, China",
  locale: "en", // BCP 47 language tag for the HTML lang attribute
};

const social: Social = [
  // Shown as icons in the sidebar; icon names come from src/resources/icons.ts.
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/liuyanliang666",
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
  },
];

const home: Home = {
  path: "/",
  // The link-preview image; regenerate with scripts/make-og-image.py.
  image: "/images/og/site.jpg",
  label: "Home",
  title: person.name,
  description:
    "Computer science undergraduate at East China Normal University, working on embodied intelligence and reinforcement learning.",
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role}`,
  avatar: {
    display: true,
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        I work on embodied intelligence and reinforcement learning. A robot can be shown how a task
        goes right, but only its own mistakes teach it what to do when things go wrong. Away from
        the desk, I'm usually on a court or a pitch.
      </>
    ),
    callout: {
      title: "Open to research collaborations:",
      content: (
        <>
          feel free to <EmailLink email={person.email}>email me</EmailLink>.
        </>
      ),
    },
  },
  work: {
    display: true,
    title: "Experience",
    experiences: [
      // Newest first. logo (a file under public/) and link are optional;
      // achievements takes one bullet per entry and can stay empty.
      {
        company: "Digital Media & Computer Vision Lab (DMCV)",
        link: "https://dmcv.sjtu.edu.cn/",
        timeframe: "Oct 2025 - Present",
        role: (
          <>
            Undergraduate Research Assistant, advised by{" "}
            <a href="https://tanxincs.github.io/" target="_blank" rel="noopener noreferrer">
              Prof. Xin Tan
            </a> (ECNU)
          </>
        ),
        logo: "/images/brand/dmcv.png",
        achievements: [],
      },
    ],
  },
  studies: {
    display: true,
    title: "Education",
    institutions: [
      {
        name: "East China Normal University",
        timeframe: "2024 - Present",
        description: <>School of Computer Science and Technology, B.S. in Computer Science.</>,
        logo: "/images/brand/ecnu-emblem.svg",
      },
    ],
  },
  publications: {
    display: true, // shows "Coming soon." until items has entries
    title: "Publications",
    items: [
      // Newest first. Wrap your own name in <strong> so it stands out in the author list.
      // {
      //   title: "Paper title goes here",
      //   authors: (
      //     <>
      //       First Author, <strong>Your Name</strong>, Last Author
      //     </>
      //   ),
      //   venue: "Conference or journal name",
      //   year: "2026",
      //   status: "Under review", // omit this field once it's accepted
      //   description: <>One sentence on what the paper does and why it matters.</>,
      //   links: [
      //     { label: "arXiv", href: "https://arxiv.org/abs/0000.00000", icon: "document" },
      //     { label: "Code", href: "https://github.com/", icon: "github" },
      //   ],
      // },
    ],
  },
  awards: {
    display: true, // shows "Coming soon." until items has entries
    title: "Awards",
    items: [
      // Newest first. Scholarships carry the academic year they were awarded for.
      { title: "National Scholarship, Ministry of Education of China", year: "2025 - 2026" },
      { title: "National Scholarship, Ministry of Education of China", year: "2024 - 2025" },
    ],
  },
  technical: {
    display: false, // flip to true once you fill in your own stack
    title: "Technical skills",
    skills: [
      {
        title: "Your main language or framework",
        description: <>What you use it for.</>,
        tags: [{ name: "Python", icon: "python" }],
      },
    ],
  },
};

const work: Work = {
  path: "/work",
  label: "Projects",
  title: `Projects – ${person.name}`,
  description: `Open-source projects by ${person.name}`,
  // Each .mdx file in src/app/work/projects becomes a card on the home page
  // and a page at /work/<file-name>/.
};

export { person, social, home, about, work };
