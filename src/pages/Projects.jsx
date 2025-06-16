import React, { useEffect, useRef } from 'react';

import { useScroll } from 'framer-motion';
import Lenis from '@studio-freight/lenis';
import ProjectCard from '../components/ProjectCard/ProjectCard';

const Projects = () => {
  const container = useRef(null)
  const lenisRef = useRef(null);


  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end'],
  })

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  const projects = [
    {
      id: 1,
      title: "AI Powered Financial App",
      tools: [
        "Express",
        "MongoDB",
        "OpenAI API",
        "AWS SES",
        "AWS S3",
        "Node Mailer",
        "Joi",
        "Puppeteer",
        "EC2",
        "PM2",
        "Nginx"
      ],
      role: "Backend Developer",
      description: "Me and my team built an AI-powered financial mobile application. I have developed API using Express, Typescript, OpenAI, AWS, and MongoDB. Used OTP via AWS SES, Google, and Facebook for the authentication system. Built AI assistants using OpenAI's latest model and trained using our dataset. Voice messages are converted to text using AWS Transcribe. The app fetches data from Google Sheets and generates a PDF term sheet, sent via AWS SES."
    },
    {
      id: 2,
      title: "Travel Agency App",
      tools: [
        "NextJS",
        "Tailwind CSS",
        "Google Maps",
        "NestJS",
        "TypeScript",
        "MySQL",
        "AWS S3",
        "Sun-Editor",
        "Gmail Passkey"
      ],
      role: "Full Stack Developer",
      description: "I have designed and developed a full-stack web app for 2Expedition, a travel agency in Armenia. I created the UI using NextJS, Typescript, MUI, TailwindCSS, Google Maps, Sun-Editor, and React Slick. The app supports multiple languages and currencies. I developed the API using NestJS, Typescript, MySQL, TypeORM, AWS, and Nodemailer. I deployed the front-end app to AWS Amplify and the back-end app to AWS EC2."
    },
    {
      id: 3,
      title: "AI Powered Real Estate",
      tools: [
        "React",
        "Bootstrap",
        "SCSS",
        "Stripe",
        "Express",
        "TypeScript",
        "MongoDB",
        "Azure Blob",
        "OpenAI API",
        "Replicate AI",
        "Cronjob",
        "JWT"
      ],
      role: "Full Stack Developer",
      description: "My team built an AI-based real estate app using Replicate API and OpenAI. We used Express, Typescript, OpenAI, Replicate, Stripe, and Mongoose to develop the API. We utilized NextJS, Formik, TailwindCSS, and other npm libraries for the UI. We have trained multiple AI assistants using the latest GPT model and integrated Replicate API for image processing. We added role-based auth, subscription plans, Cron job scheduling, and payment integration with Stripe."
    },
    {
      id: 4,
      title: "Newsroom Management",
      tools: [
        "NextJS",
        "Material UI",
        "Redux",
        "Sun Editor",
        "Calendar"
      ],
      role: "Full Stack Developer",
      description: "My team and I developed a newspaper management dashboard application called Newsroom Management. As a front-end developer, I worked on creating the dashboard using NextJS, Material UI, Redux, Calendar, and other necessary npm libraries. We used React Redux to manage the application's state and React-hook-form and Sun Editor to handle forms."
    }
  ];

  return (
    <div id="projects" className="relative z-50 my-12 lg:my-24">

      <div className="sticky top-10">
        <div className="w-[80px] h-[80px] bg-violet-100 rounded-full absolute -top-3 left-0 translate-x-1/2 filter blur-3xl opacity-30"></div>

        {/* Section title */}
        <div className="flex items-center justify-start relative">
          <span className="bg-[#1a1443] absolute left-0 w-fit text-white px-5 py-3 text-xl rounded-md">
            PROJECTS
          </span>
          <span className="w-full h-[2px] bg-[#1a1443]"></span>
        </div>
      </div>

      {/* Projects list */}
      <div className="pt-24">
        <div className="flex flex-col gap-6" ref={container}>
          {projects.map((project, index) => (

            <div className="box-border  mx-auto max-w-2xl flex items-center sticky top-0 justify-center rounded  transition-all duration-[0.5s]">
              <ProjectCard
                key={project.id}
                project={project}
                progress={scrollYProgress}
                range={[index * 0.25, 1]}
                targetScale={1 - (projects.length - index) * 0.05}
                role={project.role}
              />
            </div>

          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;