// The View more button appears on its own once there are more than 3 projects.
// Leave "live" empty until the project is deployed; the button shows as not ready.
export const projects = [
  {
    title: "Job Search Platform",
    cover: "/covers/jobs.svg",
    description: "Search and filter job openings, explore trending skills and manage your job search behind a login.",
    stack: ["React.js", "React Router", "JavaScript", "CSS"],
    github: "https://github.com/KoppulaAkhila917/Job-search-platform",
    live: "https://jobsearch-platform.netlify.app/",
  },
  {
    title: "ShopEase",
    cover: "/covers/shop.svg",
    description: "An online store front that loads products from the Fake Store API and shows details for each item.",
    stack: ["React.js", "JavaScript", "Fetch API"],
    github: "https://github.com/KoppulaAkhila917/react-ecommerce-application",
    live: "https://shop-ease-web.netlify.app/",
  },
  {
    title: "Portfolio Website",
    cover: "/covers/portfolio.svg",
    description: "This site: a responsive React portfolio built from reusable components, with live GitHub data.",
    stack: ["React.js", "Vite", "CSS"],
    github: "https://github.com/KoppulaAkhila917/personal-portfolio-website", // add after you push this folder to GitHub
    live: "https://myportfolio917.netlify.app/", // add your Vercel URL
  },
];
