"use client";

import { Fragment, useRef } from "react";
import { addedProjects, addedProjectUrl } from "@/data/addedProjects";
import { useInertialScroll } from "@/hooks/useInertialScroll";
import { ProjectMediaButton, ProjectVideoThumbnail, useProjectMediaLightbox, type ProjectMediaItem } from "./ProjectMediaLightbox";

export function AddedProjectIntro({ projectKey }: { projectKey: string }) {
  const project = addedProjects[projectKey];
  const scrollRef = useRef<HTMLDivElement>(null);
  const files: ProjectMediaItem[] = project.images.map((file) => file.endsWith(".mp4")
    ? { type: "local-video", src: addedProjectUrl(project.folder, file), title: file, aspectRatio: "16 / 9" }
    : { type: "image", src: addedProjectUrl(project.folder, file), alt: `${project.title} ${file}` });
  const media: ProjectMediaItem[] = project.vimeo ? [{ type: "vimeo", src: `https://player.vimeo.com/video/${project.vimeo}?title=0&byline=0&portrait=0&badge=0&vimeo_logo=0&loop=1`, title: project.title, thumbnailSrc: addedProjectUrl(project.folder, project.thumbnail), aspectRatio: projectKey === "vdas-02/ace98" ? "240 / 366" : projectKey === "vdas-02/baseball" ? "240 / 356" : projectKey === "vdas-02/sfc" ? "1 / 1" : projectKey === "vdas-02/metahuman-sandiego-padres" ? "4 / 5" : "16 / 9" }, ...files] : files;
  const { openMedia, lightbox } = useProjectMediaLightbox(media);
  useInertialScroll(scrollRef);
  const renderItem = (item: ProjectMediaItem, index: number, small = false) => item.type === "vimeo" ? <ProjectVideoThumbnail key={item.src} {...item} containThumbnail className={`h-[calc(100svh-7rem)] ${projectKey === "vdas-02/ace98" ? "aspect-[240/366]" : projectKey === "vdas-02/baseball" ? "aspect-[240/356]" : projectKey === "vdas-02/sfc" ? "aspect-square" : projectKey === "vdas-02/metahuman-sandiego-padres" ? "aspect-[4/5]" : "aspect-video"} shrink-0 bg-black`} onOpen={() => openMedia(index)} /> :
    <ProjectMediaButton key={item.src} label={`Open ${project.title} ${index + 1}`} className={small ? "h-full w-full min-h-0" : "h-[calc(100svh-7rem)] shrink-0"} onOpen={() => openMedia(index)}>
      {item.type === "image" ? <img src={item.src} alt={item.alt} draggable={false} className={`block h-full ${small ? "w-full" : "w-auto max-w-none"} object-contain transition-transform duration-[500ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025] group-hover:duration-[2000ms]`} /> : item.type === "local-video" ? <span className="relative block h-full"><video src={`${item.src}#t=0.1`} preload="metadata" muted playsInline className="block h-full w-auto max-w-none object-contain transition-transform duration-[500ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025] group-hover:duration-[2000ms]" /><span className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[34px] text-white">▶</span></span> : null}
    </ProjectMediaButton>;
  const groups: number[][] = projectKey === "vdas-02/metahuman-sandiego-padres" ? [[0], [1], [2], [3], [4], [5, 6], [7], [8], [9], [10]] : projectKey === "when-student-01/museum" ? [[0], [1, 2], [3], [4, 5], [6]] : projectKey === "when-student-01/blender" ? [[0, 1], [2], [3, 4], [5], [6], [7], [8], [9, 10], [11, 12], [13], [14], [15, 16], [17], [18, 19], ...media.slice(20).map((_, index) => [index + 20])] : media.map((_, index) => [index]);

  return <>
    <section className="vdas-project-page -mt-7 -translate-x-[6px] h-[calc(100svh-3rem)] overflow-hidden bg-[#EDEDED]">
      <div ref={scrollRef} className="vdas-project-scroll h-full overflow-x-auto overflow-y-hidden">
        <div className="flex h-full min-w-max items-center gap-3 px-6 md:gap-[1.5vw] md:px-10">
          <section className={`flex h-[calc(100svh-8rem)] shrink-0 translate-x-3 -translate-y-[100px] flex-col justify-center ${projectKey === "when-student-01/isometric-bar" ? "w-[28vw] min-w-[22rem] max-w-[30rem]" : "w-[38vw] min-w-[28rem] max-w-[40rem] mr-6"}`}>
            <h1 className="text-[28px] font-medium leading-tight tracking-[-0.04em]">{project.title}</h1>
            {project.description.length > 0 && <div className="mt-7 space-y-4 text-[15px] leading-[1.4] tracking-[-0.025em] [word-break:keep-all] [overflow-wrap:break-word]">{project.description.map((paragraph) => {
              const lineBreaks = projectKey === "when-student-01/museum" ? ["당시 ", "이중섭 선생님의 작품도 "] : projectKey === "vdas-02/ace98" ? ["Again, GameBoy라는 ", "근질근질해 이틀 만에 "] : [];
              const pieces = lineBreaks.reduce<string[]>((parts, marker) => parts.flatMap((part) => { const at = part.indexOf(marker); return at < 0 ? [part] : [part.slice(0, at + marker.length), part.slice(at + marker.length)]; }), [paragraph]);
              return <p key={paragraph}>{pieces.map((piece, index) => <Fragment key={index}>{index > 0 && <br />}{piece}</Fragment>)}</p>;
            })}</div>}
          </section>
          {groups.map((group) => group.length === 1 ? renderItem(media[group[0]], group[0]) : <div key={group.join("-")} className={`flex h-[calc(100svh-7rem)] shrink-0 flex-col gap-3 md:gap-[1.5vw] ${projectKey === "vdas-02/metahuman-sandiego-padres" ? "w-[calc((100svh-7rem-0.75rem)*1.5)] md:w-[calc((100svh-7rem-1.5vw)*1.5)]" : "w-[calc((100svh-7rem-0.75rem)*0.8888889)] md:w-[calc((100svh-7rem-1.5vw)*0.8888889)]"}`}>{group.map((index) => renderItem(media[index], index, true))}</div>)}
        </div>
      </div>
    </section>
    {lightbox}
  </>;
}
