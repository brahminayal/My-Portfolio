import React, { useEffect, useRef } from "react";

import { motion } from "framer-motion";
import useIntersect from "../../utils/useIntersectionObserver";

export default function AboutMe({
  setIsVisible,
}: {
  setIsVisible: () => void;
}) {
  // Call the useIntersect hook and receive the setNode and entry variables
  const { entry, setNode } = useIntersect({
    root: null, // The element used as the viewport for checking visibility, null means the browser viewport
    rootMargin: "0px", // Margin around the root element (in pixels)
    threshold: 0.5, // A threshold value between 0 and 1, indicating the percentage of the target element that should be visible before the callback is invoked
  });

  const observeRef = useRef(null);

  useEffect(() => {
    setNode(observeRef.current);
  }, []);

  useEffect(() => {
    if (!!entry?.isIntersecting) {
      setIsVisible();
    }
  }, [entry?.isIntersecting]);

  return (
    <motion.section
      id="_about-me"
      ref={observeRef}
      className="relative mt-8 cursor-default bg-dark-100/20 p-6 text-[13px] font-medium leading-[150%] text-gray-100 shadow-lg transition-all duration-300 ease-in hover:bg-dark-100/40 md:relative md:m-auto md:mb-32 md:mt-0 md:w-max md:rounded-[30px] md:p-16 md:text-[16px]"
    >
      <div className="absolute -top-12 left-1/2 w-[90px] -translate-x-1/2">
        <motion.h2 className="heading-gradient text-lg font-semibold text-white">
          About Me
        </motion.h2>
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "100%" }}
          transition={{ duration: 0.5, ease: "easeIn" }}
          className="heading-gradient-underline h-[1px]"
        />
      </div>
      <br />

      <p className="max-w-3xl !leading-loose transition-all duration-300 ease-in hover:text-white/70">
        I'm a full-stack developer passionate about building meaningful and user-friendly web applications.
        My journey started with curiosity about how the web works and has grown into a focus on turning ideas into real, working software.
      </p>
      <br />
      <p className="max-w-3xl !leading-loose transition-all duration-300 ease-in hover:text-white/70">
        I work mainly with Next.js, MySQL, SQL Server Management Studio, and CSS, exploring both the frontend and backend sides of development.
        I enjoy learning how to connect design, logic, and functionality into experiences that make sense for real users.
      </p> 
      <br />
      <p className="max-w-3xl !leading-loose transition-all duration-300 ease-in hover:text-white/70">
         Collaboration is a big part of how I learn and grow — I love discussing ideas with product and design teams,
         and I believe great software comes from understanding problems deeply before writing any code.
         As I continue to build my skills, my goal is simple: write clean, efficient code, keep learning from every project,
         and become the kind of developer who makes both the product and the team better.
      </p> 
      
      <br />
      <p className="transition-all duration-300 ease-in hover:text-white/70">
        Tech Stack:
      </p>
      <div className="mt-2 space-y-6">
        <div>
          <h3 className="mb-0 text-sm font-medium text-white/70">Frontend:</h3>
          <div className="flex flex-wrap gap-x-1 gap-y-2">
            {[
              "Next.js",
              "React",
              "TypeScript",
              "JavaScript",
              "CSS",
            ].map((skill, index, array) => (
              <span
                key={skill}
                className="text-sm text-yellow transition-all duration-300 ease-in hover:text-white/70"
              >
                {skill}
                {index !== array.length - 1 && ","}
              </span>
            ))}
          </div>
        </div>
        <div>
          <h3 className="mb-0 text-sm font-medium text-white/70">
            Backend & Database:
          </h3>
          <div className="flex flex-wrap gap-x-1 gap-y-2">
            {["Node.js", "SQL Server Mangement Studio", "MySQL", "MongoDB"].map(
              (skill, index, array) => (
                <span
                  key={skill}
                  className="text-sm text-yellow transition-all duration-300 ease-in hover:text-white/70"
                >
                  {skill}
                  {index !== array.length - 1 && ","}
                </span>
              ),
            )}
          </div>
        </div> 
        <div>
          <h3 className="mb-0 text-sm font-medium text-white/70">
            Tools & Methodologies:
          </h3>
          <div className="flex flex-wrap gap-x-1 gap-y-2">
            {[
              "Git",
              "SEO Search Engine Optimization",
              "Web Performance",
              "Agile/Scrum",
            ].map((skill, index, array) => (
              <span
                key={skill}
                className="text-sm text-yellow transition-all duration-300 ease-in hover:text-white/70"
              >
                {skill}
                {index !== array.length - 1 && ","}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
  
  return(
     <motion.section
      id="_education"
      ref={observeRef}
      className="relative mt-8 cursor-default bg-dark-100/20 p-6 text-[13px] font-medium leading-[150%] text-gray-100 shadow-lg transition-all duration-300 ease-in hover:bg-dark-100/40 md:relative md:m-auto md:mb-32 md:mt-0 md:w-max md:rounded-[30px] md:p-16 md:text-[16px]"
    >
      <div className="absolute -top-12 left-1/2 w-[90px] -translate-x-1/2">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "100%" }}
          transition={{ duration: 0.5, ease: "easeIn" }}
          className="heading-gradient-underline h-[1px]"
        />
      </div>
      
      <h2 className="mb-8 text-2xl font-bold text-white">Education</h2>

      <div className="space-y-8">
        <div className="education-item">
          <h3 className="text-xl font-semibold text-green">Lovely Professional University</h3>
          <p className="text-gray-300">Masters in Computer Application</p>
          <p className="text-gray-400">2025 - Present</p>
          <h3 className="text-xl font-semibold text-green">SSJ University</h3>
          <p className="text-gray-300">Bachelors in Computer Application</p>
          <p className="text-gray-400">2022 - 2025</p>
          <p className="mt-2 text-gray-200"></p>
        </div>

        <div className="education-item">
          <h3 className="text-xl font-semibold text-green">Your High School Name</h3>
          <p className="text-gray-300">12th Standard (PCM)</p>
          <p className="text-gray-400">2021 - 2023</p>
          <p className="mt-2 text-gray-200">Percentage: 85%</p>
        </div>
      </div>
    </motion.section>
  );
}
