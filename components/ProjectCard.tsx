"use client";

import React, { useEffect, useState } from "react";

import Image from "next/image";
import Link from "next/link";

import useInView from "@/hooks/useInView";
import { useIsVisible } from "@/hooks/useIsVisible";
import CornerFrame from "@/components/CornerFrame";
import MobileTriple from "@/components/MobileTriple";

interface Link {
  url: string;
  icon: React.ElementType;
}

interface Props {
  id: string;
  title: string;
  description: string;
  stack: string[];
  image: string;
  mobileImages?: string[];
  coverBackdrop?: string;
  duration: string;
  links: Link[];
}

const ProjectCard = ({
  id,
  title,
  description,
  stack,
  image,
  mobileImages,
  coverBackdrop,
  duration,
  links,
}: Props) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  // TRACK WHEN THE IMAGE IS IN THE MIDDLE OF THE WINDOW
  const [cardRef, isInView] = useInView({
    root: null,
    rootMargin: "-40% 0px -40% 0px",
    threshold: 0.1,
  });
  const hasBeenVisible = useIsVisible(cardRef);

  useEffect(() => {
    if (!isInView) return;
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % stack.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [stack.length, isInView]);

  return (
    <div
      ref={cardRef}
      className={`flex flex-col w-full h-auto mb-6 md:max-w-[1200px] md:flex-row md:h-auto || bg-neutral-200/10 dark:bg-[#1B1212]/25 backdrop-blur-xm border-[1px] rounded-2xl border-gray-200/80 dark:border-neutral-800/50 overflow-hidden ||  transition-transform ease-out duration-500 ${
        hasBeenVisible ? "translate-y-0" : "translate-y-8"
      }`}
    >
      {/* ----- CARD DATA SECTION ----- */}
      <div
        className={`flex flex-col md:justify-center px-5 md:pl-9 md:pr-4 pb-5 md:py-8 md:w-[36%] md:shrink-0 order-3 md:order-1`}
      >
        {/* CARD TITLE AND DURATION */}
        <div className="flex justify-between">
          <h1 className="flex text-2xl md:text-3xl font-bold text-neutral-800 dark:text-neutral-200">
            {title}
          </h1>
          <p className="flex items-center text-xm text-neutral-500 dark:text-neutral-400/90">
            {duration}
          </p>
        </div>
        {/* CARD DESCRIPTION */}
        <p className="mt-4 || text-sm lg:text-base font-light text-gray-600 dark:text-neutral-100">
          {description}
        </p>
        {/* TECH STACK */}
        <ul className="inline-flex flex-wrap mt-4 || text-xm">
          {stack.map((s, index) => (
            <li
              key={index}
              className={`text-neutral-500 dark:text-neutral-400/90 font-semibold ${
                !isInView ? "" : index === currentIndex ? "animate-pulse" : ""
              }`}
            >
              {s}
              {index < stack.length - 1 && <span className="mx-2">•</span>}
            </li>
          ))}
        </ul>
        {/* ----- BUTTONS ----- */}
        <div className="flex pt-5 md:pt-7 justify-start items-center pb-5 md:pb-0">
          {/* SEE MORE BUTTON */}
          <Link href={`/projects/${id}`}>
            <button className="md:w-24 p-2 || border w-24 border-neutral-500 bg-transparent text-neutral-700 dark:text-neutral-200 rounded-3xl hover:text-neutral-400 hover:border-neutral-400">
              <p className="text-sm">See More</p>
            </button>
          </Link>
          {/* PROJECT LINKS */}
          <div className="flex items-center pl-2">
            {links.map((link, index) => {
              const Icon = link.icon;
              return (
                <a
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon className="ml-3 text-xl text-neutral-400 hover:text-neutral-300" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
      {/* ----- IMAGE SECTION ----- */}
      {/* IMAGE */}
      <div
        className="flex h-auto md:flex-1 order-2 items-center justify-center p-3 md:p-4"
      >
        <CornerFrame className="w-full h-fit">
          {mobileImages ? (
            <MobileTriple images={mobileImages} />
          ) : coverBackdrop ? (
            <div className="relative flex items-center justify-center w-full aspect-[1000/628] p-[5%]">
              {/* Backdrop inset evenly (see MobileTriple) so it sits closer
                  to the cover without changing the cover's size */}
              <div
                aria-hidden
                className={`absolute inset-x-[2%] inset-y-[3.185%] rounded-2xl bg-gradient-to-b ${coverBackdrop}`}
              />
              <Image
                src={image}
                width={1200}
                height={760}
                alt="Project Picture"
                className="relative h-full w-auto max-w-full rounded-lg shadow-[0_8px_20px_rgba(28,25,23,0.22)]"
              />
            </div>
          ) : (
            <Image
              src={image}
              width={1200}
              height={760}
              alt="Project Picture"
              className="w-full h-auto rounded-lg"
            />
          )}
        </CornerFrame>
      </div>
    </div>
  );
};

export default ProjectCard;
