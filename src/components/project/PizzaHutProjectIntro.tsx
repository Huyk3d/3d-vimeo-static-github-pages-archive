"use client";

import { useEffect, useRef, useState } from "react";
import { addedProjects, addedProjectUrl } from "@/data/addedProjects";
import { useInertialScroll } from "@/hooks/useInertialScroll";
import { ProjectMediaButton, ProjectVideoThumbnail, useProjectMediaLightbox } from "./ProjectMediaLightbox";

const project = addedProjects["vdas-02/mcp-project-pizza-hut"];
const videos = [
  { id: "1254576962", type: "vimeo" as const, src: "https://player.vimeo.com/video/1254576962?title=0&byline=0&portrait=0&badge=0&vimeo_logo=0&loop=1", title: "MCP Project - Pizza hut", aspectRatio: "426 / 240", thumbnailSrc: "" },
  { id: "1254576961", type: "vimeo" as const, src: "https://player.vimeo.com/video/1254576961?title=0&byline=0&portrait=0&badge=0&vimeo_logo=0&loop=1", title: "MCP Project - Pizza hut previz", aspectRatio: "426 / 120", thumbnailSrc: "" },
];
const images = project.images.map((file) => ({ type: "image" as const, src: addedProjectUrl(project.folder, file), alt: `${project.title} ${file}` }));
const media = [...videos, ...images];
const pptCount = 11;

export function PizzaHutProjectIntro() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [thumbnails, setThumbnails] = useState<Record<string, { src: string; fallback: string }>>({});
  const { openMedia, lightbox } = useProjectMediaLightbox(media);
  useInertialScroll(scrollRef);

  useEffect(() => {
    const controller = new AbortController();
    for (const video of videos) {
      const endpoint = `https://vimeo.com/api/oembed.json?url=${encodeURIComponent(`https://vimeo.com/${video.id}`)}&width=1920`;
      fetch(endpoint, { signal: controller.signal, cache: "no-store" })
        .then((response) => {
          if (!response.ok) throw new Error("Unable to load Vimeo thumbnail");
          return response.json();
        })
        .then((data: { thumbnail_url?: string }) => {
          if (!data.thumbnail_url || controller.signal.aborted) return;
          const thumbnail = new URL(data.thumbnail_url);
          if (thumbnail.hostname !== "i.vimeocdn.com") return;
          thumbnail.pathname = thumbnail.pathname.replace(/-d_\d+(?:x\d+)?$/, "-d_1920");
          setThumbnails((current) => ({ ...current, [video.id]: { src: thumbnail.href, fallback: data.thumbnail_url! } }));
        })
        .catch(() => { /* Keep the video playable if Vimeo metadata is unavailable. */ });
    }
    return () => controller.abort();
  }, []);

  const artwork = (index: number, small = false) => {
    const item = images[index];
    return <ProjectMediaButton key={item.src} label={`Open ${item.alt}`} className={small ? "h-full w-full min-h-0" : "h-[calc(100svh-7rem)] shrink-0"} onOpen={() => openMedia(index + videos.length)}>
      <img src={item.src} alt={item.alt} draggable={false} className={`block h-full ${small ? "w-full" : "w-auto max-w-none"} object-contain transition-transform duration-[500ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025] group-hover:duration-[2000ms]`} />
    </ProjectMediaButton>;
  };

  const groups: number[][] = [];
  for (let index = pptCount; index < images.length;) {
    groups.push([index++]);
    if (index + 1 < images.length) groups.push([index++, index++]);
    else if (index < images.length) groups.push([index++]);
  }

  return <>
    <section className="vdas-project-page -mt-7 -translate-x-[6px] h-[calc(100svh-3rem)] overflow-hidden bg-[#EDEDED]">
      <div ref={scrollRef} className="vdas-project-scroll h-full overflow-x-auto overflow-y-hidden">
        <div className="flex h-full min-w-max items-center gap-3 px-6 md:gap-[1.5vw] md:px-10">
          <section className="mr-6 flex h-[calc(100svh-8rem)] w-[38vw] min-w-[28rem] max-w-[40rem] shrink-0 translate-x-3 -translate-y-[100px] flex-col justify-center">
            <h1 className="text-[28px] font-medium leading-tight tracking-[-0.04em]">{project.title}</h1>
            <div className="mt-7 space-y-4 text-[15px] leading-[1.4] tracking-[-0.025em] [word-break:keep-all] [overflow-wrap:break-word]">{project.description.map((paragraph, index) => index === 1 ? <p key={paragraph}>{paragraph.split("받았으며, ")[0]}받았으며,<br />{paragraph.split("받았으며, ")[1]}</p> : <p key={paragraph}>{paragraph}</p>)}</div>
          </section>
          {videos.map((video, index) => <ProjectVideoThumbnail key={video.src} {...video} thumbnailSrc={thumbnails[video.id]?.src ?? ""} fallbackThumbnailSrc={thumbnails[video.id]?.fallback} containThumbnail className={`h-[calc(100svh-7rem)] ${index === 0 ? "aspect-[426/240] md:-ml-4" : "aspect-[426/120]"} shrink-0 bg-black md:-translate-x-[73px]`} onOpen={() => openMedia(index)} />)}
          {images.slice(0, pptCount).map((_, index) => artwork(index))}
          {groups.map((group) => group.length === 1 ? artwork(group[0]) : <div key={group.join("-")} className="flex h-[calc(100svh-7rem)] w-[calc((100svh-7rem-0.75rem)*0.8888889)] shrink-0 flex-col gap-3 md:w-[calc((100svh-7rem-1.5vw)*0.8888889)] md:gap-[1.5vw]">{group.map((index) => artwork(index, true))}</div>)}
        </div>
      </div>
    </section>
    {lightbox}
  </>;
}
