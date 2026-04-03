import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export interface ProjectMedia {
  /** Local video file path (relative to /public) */
  src?: string;
  /** YouTube video ID */
  youtubeId?: string;
  /** Poster/thumbnail image for video */
  poster?: string;
  /** Caption for this media item */
  label?: string;
}

export interface Project {
  title: string;
  description?: string[];
  imgSrc?: string;
  onlyTitle?: boolean;
  longDescription?: string;
  techStack?: string[];
  media?: ProjectMedia[];
}

interface ProjectCardProps {
  project: Project;
  onClick?: () => void;
}

export function ProjectCard({ project, onClick }: ProjectCardProps) {
  const isClickable = !!onClick;

  return (
    <div
      className={cn(
        "h-full flex flex-col overflow-hidden p-6",
        isClickable && "cursor-pointer group"
      )}
      onClick={onClick}
      onKeyDown={(e) => {
        if (isClickable && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onClick?.();
        }
      }}
      role={isClickable ? "button" : undefined}
      tabIndex={isClickable ? 0 : undefined}
      aria-label={isClickable ? `View details for ${project.title}` : undefined}
    >
      <div
        className={cn(
          "h-[300px] w-full relative flex justify-center items-center transition-transform duration-200",
          project.onlyTitle ? "border-white border-4" : "",
          isClickable && "group-hover:scale-[1.02]"
        )}
      >
        {project.imgSrc && (
          <Image
            src={project.imgSrc}
            alt={project.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 85vw, 30vw"
          />
        )}
        {project.onlyTitle && (
          <h3 className="uppercase p-6 text-center" data-text={project.title}>
            {project.title}
          </h3>
        )}
      </div>
      {project.description && (
        <div className="flex flex-col flex-1 pt-4">
          <h3
            className="text-2xl mb-4 min-h-[64px] flex items-center"
            data-text={project.title}
          >
            {project.title}
          </h3>
          <ul className="list-disc list-inside marker:text-custom-green space-y-2">
            {project.description.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
