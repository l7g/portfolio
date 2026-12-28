import type { Profile } from "../profile";

export const profile: Profile = {
  role: "Junior full stack developer and data analyst.",
  status: "Cagliari | available to relocate | looking for my first job",
  summary:
    "I develop websites and applications in React and Next.js, and I analyse data with Python. I designed and built this website myself. In 2026, I analysed referendum results and delivered 15 charts to a client in Cagliari. I am looking for my first job as a full stack developer, in Cagliari or elsewhere.",
  jobs: [
    {
      when: "March 2026",
      title: "Data Analysis for Spazio Mesu, Cagliari",
      text: "I found and cleaned the 2026 referendum data for Cagliari. I delivered 15 charts, including a building-by-building map of the vote, for the client's Instagram page.",
      link: {
        label: "The Instagram post",
        href: "https://www.instagram.com/p/DWWlBIPCPXw/",
      },
    },
    {
      when: "Dec 2022 - May 2023",
      title: "Frontend Intern at Accenture",
      text: "I developed components in React and TypeScript for an enterprise client's CRM, and connected them to APIs. I worked in an Agile team and discussed new features with the client.",
    },
  ],
  education: [
    {
      when: "Sep 2026 - Nov 2026",
      title: "Associate Data Scientist in Python - DataCamp",
      text: "Studied data science and machine learning.",
      link: {
        label: "Statement of accomplishment",
        href: "https://www.datacamp.com/completed/statement-of-accomplishment/track/f74c6f95479e201b7da7f5982e05211f4281de3a?utm_medium=organic_social&utm_campaign=sharewidget&utm_content=soa",
      },
    },
    {
      when: "Aug 2026",
      title: "Data Analyst in Python - DataCamp",
      text: "Learnt to manipulate, analyse and visualise data.",
      link: {
        label: "Statement of accomplishment",
        href: "https://www.datacamp.com/completed/statement-of-accomplishment/track/55f615ec81af4a4c09fbcd625694fe4cb550e1f3?utm_medium=organic_social&utm_campaign=sharewidget&utm_content=soa",
      },
    },
    {
      when: "Dec 2024 - Mar 2025",
      title: "Microsoft Developer - Generation Italy",
      text: ".NET Development",
    },
    {
      when: "Apr 2022 - Nov 2022",
      title: "Full Stack Developer - Develhope",
      text: "Full stack development in JavaScript, TypeScript, React, Node.js and Express. Final team project.",
    },
    {
      when: "Sep 2015 - Jun 2021",
      title: "Liceo Classico Siotto Pintor",
      text: "High School Diploma in Classical Studies",
    },
  ],
  tools: [
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "C# and .NET",
    "SQL",
    "Python",
    "pandas",
    "Git and GitHub",
    "Automated tests",
  ],
  languages: ["Italian (native)", "English (C1)", "French (A2)", "Dutch (A1)"],
};
