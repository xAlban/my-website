"use client";

import React, { useState } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { type Project, ProjectCard } from "@/components/ProjectCard";
import { ProjectDialog } from "@/components/ProjectDialog";

const projects: Project[] = [
  {
    title: "Virtual dressing experiences for e-commerce platforms",
    description: [
      "Front-end development of an innovative virtual dressing experience.",
      "Direct integration into client websites.",
    ],
    imgSrc: "/screen_experience_veesual_desktop.png",
    longDescription:
      "Developed immersive virtual try-on experiences allowing e-commerce customers to visualize clothing on themselves in real-time. Integrated directly into client storefronts with optimized performance.",
    techStack: ["React", "TypeScript", "Three.js", "WebGL"],
    media: [
      {
        src: "/videos/virtual-dressing-demo.mp4",
        label: "Virtual Dressing Demo",
        poster: "/screen_experience_veesual_desktop.png",
      },
    ],
  },
  {
    title: "IoT Mobile App with Augmented Reality",
    description: ["Front-end development and communication with IoT devices"],
    imgSrc: "/sauter_modulo_6.jpeg",
    longDescription:
      "Built a mobile application for monitoring and controlling IoT devices with an augmented reality interface for on-site equipment identification and management.",
    techStack: ["React Native", "AR", "BLE", "IoT"],
    media: [{ youtubeId: "i-V5AkkHWDs", label: "IoT App Demo" }],
  },
  {
    title: "Maybe yours!",
    onlyTitle: true,
  },
];

export default function ProjectSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <div className="w-full h-full flex flex-col justify-evenly items-center gap-y-5 gap-x-24 text-left pb-4 pt-24">
      <div className="flex flex-1 max-h-[50%] md:max-h-[70%] items-center w-full px-12 md:px-0 justify-center">
        <h2 className="cyber-glitch" data-text="PROJECTS">
          PROJECTS
        </h2>
      </div>
      <div className="flex flex-col w-full min-h-[50svh] flex-1 justify-center items-center gap-20 md:px-[40px] py-12">
        <Carousel
          opts={{
            align: "start",
            loop: false,
          }}
          className="w-full h-full max-w-[1800px]"
        >
          <CarouselContent className="min-h-[50svh]">
            {projects.map((project, index) => (
              <CarouselItem
                key={index}
                className="basis-[85%] md:basis-[30%] max-w-[500px]"
              >
                <ProjectCard
                  project={project}
                  onClick={
                    project.onlyTitle
                      ? undefined
                      : () => setSelectedProject(project)
                  }
                />
              </CarouselItem>
            ))}
          </CarouselContent>
          {projects.length > 3 && (
            <>
              <CarouselPrevious className="hidden md:flex -left-4" />
              <CarouselNext className="hidden md:flex -right-4" />
            </>
          )}
        </Carousel>
      </div>

      <ProjectDialog
        project={selectedProject}
        open={selectedProject !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
      />
    </div>
  );
}
