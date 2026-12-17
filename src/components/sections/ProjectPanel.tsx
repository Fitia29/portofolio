import Image from "next/image";
import { MaskLine } from "@/components/ui/SplitText";
import { TechList } from "@/components/ui/TechList";
import type { Project } from "@/content/site";
import type { Dictionary, ProjectText } from "@/content/types";

interface Props {
  project: Project;
  text: ProjectText;
  labels: Pick<Dictionary["projects"], "roleLabel" | "codeLabel" | "demoLabel">;
}

export function ProjectPanel({ project, text, labels }: Props) {
  return (
    <article
      data-panel
      className="grid items-center gap-10 desk:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] desk:gap-[4vw] horizontal:h-svh horizontal:w-[88vw] horizontal:flex-none horizontal:pt-21 horizontal:pr-[6vw] horizontal:pb-[calc(var(--u)*2.8)]"
    >
      <div
        data-media
        className="relative flex aspect-[16/11] items-center justify-center overflow-hidden horizontal:aspect-[4/3] horizontal:max-h-full"
        style={{ backgroundColor: project.color }}
      >
        <div data-shot style={{ aspectRatio: project.image ? `${project.image.width} / ${project.image.height}` : "16 / 10" }}
          className="relative w-[90%] overflow-hidden rounded-[10px] bg-stage shadow-[0_30px_60px_rgba(8,11,22,.45)]">
          {project.image ? (
            <Image {...project.image} alt={`${project.name}, ${text.subtitle}`} className="size-full" />
          ) : (
            <p aria-hidden="true" className="grid size-full place-items-center p-6 text-center font-display text-[clamp(26px,3.4vw,58px)] leading-none font-bold tracking-[-.045em]">
              {project.name}
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-col items-start copy gap-4 text-mist fit:gap-[calc(var(--u)*.95)] horizontal:text-[clamp(13.5px,calc(var(--u)*1.1),24px)] horizontal:leading-[1.5]">
        <h3 className="font-display text-[clamp(38px,4.2vw,76px)] fit:text-[calc(var(--u)*4)] leading-[.98] font-bold tracking-[-.045em] text-paper">
          <MaskLine>{project.name}</MaskLine>
        </h3>
        <p data-text className="font-display text-xl leading-[1.3] fit:text-[calc(var(--u)*1.4)] font-medium text-violet-light">
          {text.subtitle}
        </p>
        <p data-text>{text.context}</p>
        <p data-text>
          <strong className="font-semibold text-paper">{labels.roleLabel}</strong> {text.role}
        </p>
        {text.challenge && (
          <div data-text>
            <h4 className="mb-1.5 font-semibold text-paper">{text.challenge.title}</h4>
            <p>{text.challenge.text}</p>
          </div>
        )}
        <div data-text>
          <TechList items={project.technologies} className="text-[15px] fit:text-[clamp(12.5px,calc(var(--u)*1),21px)]" />
        </div>
        {(project.code || project.demo) && (
          <div data-text className="flex flex-wrap gap-6 font-semibold">
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noopener noreferrer" className="text-link py-2.5 fit:py-1">
                {labels.demoLabel}
              </a>
            )}
            {project.code && (
              <a href={project.code} target="_blank" rel="noopener noreferrer" className="text-link py-2.5 fit:py-1">
                {labels.codeLabel}
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
