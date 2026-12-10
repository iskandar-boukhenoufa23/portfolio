import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { Shell } from "@/components/layout/site-shell";
import { projects, getProject } from "@/data/projects";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const project = getProject((await params).slug);
  return {
    title: project ? `${project.name} — Iskandar Boukhenoufa` : "Project",
  };
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  return (
    <Shell>
      <article className="page-width detail-page">
        <Link href="/projects" className="back-link">
          <ArrowLeft size={15} /> Back to projects
        </Link>
        <div className="detail-hero">
          <div>
            <p className="kicker">{project.category}</p>
            <h1>{project.name}</h1>
            <p className="lede">{project.overview}</p>
            <div className="tag-row">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>
          <div className="detail-art" style={{ background: project.color }}>
            <div className="art-lines" />
            <span>Case study / {String(index + 1).padStart(2, "0")}</span>
          </div>
        </div>
        {project.images.length > 0 && (
          <section
            className="project-gallery"
            aria-label={`${project.name} images`}
          >
            {project.images.map((image, imageIndex) => (
              <figure key={image.src}>
                <div className="project-gallery-image">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 760px) 100vw, 50vw"
                  />
                </div>
                {image.caption && <figcaption>{image.caption}</figcaption>}
              </figure>
            ))}
          </section>
        )}
        <div className="detail-content">
          <aside>
            <p>On this page</p>
            <a href="#context">Context</a>
            <a href="#approach">Approach</a>
            <a href="#architecture">Architecture</a>
          </aside>
          <div className="detail-copy">
            <section id="context">
              <p className="kicker">The context</p>
              <h2>A considered answer to a real problem.</h2>
              <p>{project.problem}</p>
            </section>
            <section id="approach">
              <p className="kicker">The approach</p>
              <h2>From idea to useful system.</h2>
              <p>{project.solution}</p>
              <div className="detail-list">
                {project.details.map((detail, i) => (
                  <div key={detail}>
                    <span>0{i + 1}</span>
                    {detail}
                  </div>
                ))}
              </div>
            </section>
            <section id="architecture">
              <p className="kicker">Architecture</p>
              <h2>Designed for clarity at every layer.</h2>
              <p>{project.architecture}</p>
            </section>
            <div className="detail-links">
              {project.github && (
                <a href={project.github} target="_blank" rel="noreferrer">
                  GitHub repository <ArrowUpRight size={15} />
                </a>
              )}
              {project.demo && (
                <a href={project.demo} target="_blank" rel="noreferrer">
                  Live demo <ArrowUpRight size={15} />
                </a>
              )}
              <Link href="/contact">
                Discuss a similar project <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
        <div className="next-project">
          <span>Next project</span>
          <Link href={`/projects/${next.slug}`}>
            {next.name} <ArrowRight size={17} />
          </Link>
        </div>
      </article>
    </Shell>
  );
}
