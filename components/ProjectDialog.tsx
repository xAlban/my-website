"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { type Project, type ProjectMedia } from "@/components/ProjectCard";

function LocalVideoPlayer({
  src,
  poster,
  label,
}: {
  src: string;
  poster?: string;
  label?: string;
}) {
  return (
    <div className="w-full aspect-video rounded-md overflow-hidden">
      <video
        controls
        preload="none"
        playsInline
        poster={poster}
        className="w-full h-full object-contain bg-black"
        aria-label={label || "Project video"}
      >
        <source src={src} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
}

function extractYouTubeId(input: string): string {
  const match = input.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|v\/))([a-zA-Z0-9_-]{11})/
  );
  return match ? match[1] : input;
}

function YouTubeEmbed({
  youtubeId,
  label,
}: {
  youtubeId: string;
  label?: string;
}) {
  const [activated, setActivated] = useState(false);
  const videoId = extractYouTubeId(youtubeId);
  const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;

  if (activated) {
    return (
      <div className="w-full aspect-video rounded-md overflow-hidden">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full"
          title={label || "YouTube video"}
        />
      </div>
    );
  }

  return (
    <button
      className="w-full aspect-video rounded-md overflow-hidden relative group/yt cursor-pointer"
      onClick={() => setActivated(true)}
      aria-label={`Play ${label || "YouTube video"}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={thumbnailUrl} alt="" className="w-full h-full object-cover" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center group-hover/yt:bg-red-700 transition-colors">
          <svg
            viewBox="0 0 24 24"
            className="w-8 h-8 text-white fill-current ml-1"
          >
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
      </div>
    </button>
  );
}

function MediaPlayer({ media }: { media: ProjectMedia }) {
  if (media.youtubeId) {
    return <YouTubeEmbed youtubeId={media.youtubeId} label={media.label} />;
  }
  if (media.src) {
    return (
      <LocalVideoPlayer
        src={media.src}
        poster={media.poster}
        label={media.label}
      />
    );
  }
  return null;
}

interface ProjectDialogProps {
  project: Project | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProjectDialog({
  project,
  open,
  onOpenChange,
}: ProjectDialogProps) {
  if (!project) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl md:max-w-4xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl">{project.title}</DialogTitle>
          {project.longDescription && (
            <DialogDescription className="text-sm">
              {project.longDescription}
            </DialogDescription>
          )}
        </DialogHeader>

        {project.media && project.media.length > 0 && (
          <div className="flex flex-col gap-4">
            {project.media.map((mediaItem, i) => (
              <MediaPlayer key={i} media={mediaItem} />
            ))}
          </div>
        )}

        {project.techStack && project.techStack.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-custom-green px-3 py-1 text-xs text-custom-green"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
