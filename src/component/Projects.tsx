"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import ReactLenis from "lenis/react";
import { useRef } from "react";

const projects = [
  {
    title: "Finance Traker",
    src: "../src/images/project1.png",
    desc: "Created a comprehensive finance tracking application using MERN stack to track income, expenses, and savings.",
    projectUrl:"https://github.com/Codeby-Abhi/Finance_Tracker",
  },
  {
    title: "YouTube Backend",
    src: "../src/images/project2.png",
    desc: "Developed a YouTube-like platform backend with Node.js, Express, and MongoDB, implementing user authentication, video uploads, and comments.",
    projectUrl:"https://github.com/Codeby-Abhi/Backendsetup",
  },
  {
    title: "AI Playground",
    src: "../src/images/project3.png",
    desc: "Built an web app including various AI tools like translator, text summarizer and chatbot using APIs, Enhance API implimetation skills.",
    projectUrl:"https://github.com/Codeby-Abhi/AI_tools",
  },
  {
    title: "Image Enhancer",
    src: "../src/images/project4.png",
    desc: "Developed an image enhancement web app using APIs handles image uploads and fetching images from external sources.",
    projectUrl:"https://github.com/Codeby-Abhi/Image_enhancer",
  },
  {
    title: "N8N",
    src: "../src/images/project5.png",
    desc: "Out-of-the-box explored an AI automation workflow using an N8N platform, integrating various AI services to automate tasks.",
    projectUrl:"https://github.com/Codeby-Abhi/N8N",
  },
];

const StickyCard_001 = ({
  i,
  title,
  src,
  desc,
  projectUrl,
  progress,
  range,
  targetScale,
}: {
  i: number;
  title: string;
  src: string;
  desc: string;
  projectUrl: string;
  progress: any;
  range: [number, number];
  targetScale: number;
}) => {
  const container = useRef<HTMLDivElement>(null);

  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div
      ref={container}
      className="sticky top-0 flex items-center justify-center"
    >
      <motion.div
        style={{
          scale,
          top: `calc(-5vh + ${i * 20 + 100}px)`,
        }}
        className="cards relative -top-1/4 flex h-[300px] w-[90vw] sm:w-[500px] origin-top flex-col overflow-hidden rounded-3xl shadow-xl"
      >
        <img src={src} alt={title} className="h-[65%] w-full object-cover" />
        <div className="flex flex-col justify-between p-4 h-[35%] bg-[#000000]">
          <div>
            <h2 className="text-xl font-bold text-slate-200 mb-2">{title}</h2>
            <p className="text-sm text-slate-400 line-clamp-2">{desc}</p>
          </div>
          <div className="absolute top-4 right-4 bg-black/50 p-2 rounded-full hover:bg-black/70 transition-colors">
            <a href={projectUrl}><svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-white"
            >
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
            </svg>
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const Projects = () => {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  return (
    <ReactLenis root>
      <main
        ref={container}
        className="relative flex w-full flex-col items-center justify-center pb-[100vh] pt-[50vh]"
      >
        <div className="absolute left-1/2 top-[10%] grid -translate-x-1/2 content-start justify-items-center gap-6 text-center">
          <span className="relative max-w-[15ch] text-sm sm:text-base uppercase font-medium tracking-wider text-slate-300 flex flex-col items-center">
            Scroll For works
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="24" 
              height="24" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              className="mt-4 animate-bounce"
            >
              <path d="M12 5v14"/>
              <path d="m19 12-7 7-7-7"/>
            </svg>
          </span>
        </div>
        {projects.map((project, i) => {
          const targetScale = Math.max(
            0.5,
            1 - (projects.length - i - 1) * 0.1,
          );
          return (
            <StickyCard_001
              key={`p_${i}`}
              i={i}
              {...project}
              progress={scrollYProgress}
              range={[i * 0.25, 1]}
              targetScale={targetScale}
            />
          );
        })}
      </main>
    </ReactLenis>
  );
};

export default Projects;
export { StickyCard_001 };