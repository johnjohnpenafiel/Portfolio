"use client";

import React, { useEffect, useState } from "react";

import AboutCard from "./components/AboutCard";
import { aboutData } from "@/data/aboutData";

const About = () => {
  const [fadeIn, setFadeIn] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setFadeIn(true);
    }, 50);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <div className="flex -mt-[64px] || bg-[#f9fafb] dark:bg-black cursor-default">
      <section
        className={`md:mx-[17%] transition-opacity duration-500 ${
          !fadeIn ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className="flex flex-col m-10 mt-28 md:mt-44 px-4">
          <h1 className="text-3xl font-semibold text-stone-900 dark:text-neutral-200">
            John Penafiel
          </h1>
          <p className="pt-5 || text-gray-600 text-sm md:text-md font-light dark:text-neutral-100 text-pretty">
            I&apos;m a full-stack developer in New York. I build the logic and
            workflow first, then design the interface around how people use it.
            I&apos;m looking for a role on a team building with AI, where I can
            ship features end to end and stay close to the people using them.
          </p>
        </div>

        <div className="mx-10 mt-10 mb-[58px] md:mb-[122px]">
          {aboutData.map((item, i) => (
            <AboutCard
              key={item.id}
              title={item.title}
              content={item.content}
              link={item.link}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
