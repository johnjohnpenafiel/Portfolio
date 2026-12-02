"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const Hero = () => {
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setFadeIn(true);
    }, 50);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <div className=" h-screen flex flex-col overflow-hidden">
      {/* Beam Effect Container */}

      <div className="absolute inset-0 pointer-events-none">
        {/* Left Beam */}
        <div className="absolute inset-y-0 left-[25%] lg:left-[24.9%] w-px -z-10">
          <div className="absolute top-0 left-0 w-full h-0 border-r border-dashed border-[rgb(210,210,210)] dark:border-[rgb(49,49,49)] animate-beam-pulse motion-reduce:animate-beam shadow-[0_0_2px_rgba(250,250,250,1),0_0_4px_rgba(245,245,245,1)] dark:shadow-[0_0_4px_rgba(30,30,30,1)] [animation-delay:0.7s]"></div>
        </div>
        {/* Middle Beam */}
        <div className="absolute inset-y-0 left-[50%] w-px -z-10">
          <div className="absolute top-0 left-0 w-full h-0 border-r border-dashed border-[rgb(210,210,210)] dark:border-[rgb(49,49,49)] animate-beam-pulse motion-reduce:animate-beam shadow-[0_0_2px_rgba(250,250,250,1),0_0_4px_rgba(245,245,245,1)] dark:shadow-[0_0_4px_rgba(30,30,30,1)] [animation-delay:0.2s]"></div>
        </div>
        {/* Right Beam */}
        <div className="absolute inset-y-0 left-[75%] lg:left-[75.1%] w-px -z-10">
          <div className="absolute top-0 left-0 w-full h-0 border-r border-dashed border-[rgb(210,210,210)] dark:border-[rgb(49,49,49)] animate-beam-pulse motion-reduce:animate-beam shadow-[0_0_2px_rgba(250,250,250,1),0_0_4px_rgba(245,245,245,1)] dark:shadow-[0_0_4px_rgba(30,30,30,1)] [animation-delay:0.4s]"></div>
        </div>
      </div>

      {/* Existing Hero Content */}

      <div
        className={`flex flex-col h-3/4 text-center justify-end cursor-default transition-opacity duration-500 ${
          !fadeIn ? "opacity-0" : "opacity-100"
        }`}
      >
        <h5 className="text-[0.85rem] sm:text-[0.956rem] text-gray-400 font-kodchasan -mb-0.5 sm:-mb-1">
          Full-Stack Developer
        </h5>
        <h1 className="lg:text-[4.25rem] sm:text-[3.825rem] text-[2.075rem] text-neutral-900 dark:text-neutral-200">
          John Penafiel
        </h1>
        <p className="text-[clamp(10px,2.34vw,11.9px)] sm:text-[0.956rem] whitespace-nowrap text-gray-500 sm:text-gray-400 dark:text-gray-400 font-kodchasan mb-36">
          I design the interfaces and build the workflows behind them.
        </p>
      </div>
      <div className="lg:flex hidden items-top pt-10 text-lg font-normal text-gray-500">
        <div className="flex ml-[75.12%] w-px border-l border-gray-400 h-6 mr-4"></div>
        <div className="flex flex-col text-gray-700 dark:text-neutral-200 text-base">
          <p className="cursor-default">I solve, I create.</p>
          <div className="flex group">
            <Link
              href="/about"
              className="underline group-hover:text-gray-900 dark:group-hover:text-neutral-400"
            >
              More about me
            </Link>
            <Link href="/about">
              <div className="px-1 group-hover:text-gray-900 dark:group-hover:text-neutral-400 group-hover:scale-105">
                →
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
