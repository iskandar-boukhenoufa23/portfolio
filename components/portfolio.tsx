"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { projects, type ProjectCategory } from "@/data/projects";
import { siteConfig, techStrip } from "@/data/site-config";
import HeroSection from "@/components/HeroSection";

export function HomePage() {
  return (
    <>
      <section className="hero page-width">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="status-dot" /> Available for select projects
          </div>
          <p className="kicker">Hello, I&apos;m Iskandar.</p>
          <h1>
            Engineering <em>intelligent</em> systems.
            <br />
            Building products that matter.
          </h1>
          <p className="lede">
            I build full-stack applications, machine learning systems, and
            AI-powered products — from backend architecture and data pipelines
            to intuitive user experiences.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/projects">
              Explore my projects <ArrowRight size={17} />
            </Link>
            <Link className="button button-quiet" href="/contact">
              Contact me <ArrowUpRight size={17} />
            </Link>
            <a
              className="button button-quiet"
              href="/iskandar_boukhenoufa%20(3).pdf"
              download="Iskandar-Boukhenoufa-CV.pdf"
            >
              Download CV <Download size={17} />
            </a>
          </div>
          <div className="social-links">
            {siteConfig.githubProfiles.map((profile) => (
              <a
                key={profile.url}
                href={profile.url}
                target="_blank"
                rel="noreferrer"
              >
                <ArrowUpRight size={16} /> {profile.label}
              </a>
            ))}
            <a href={siteConfig.linkedin} target="_blank" rel="noreferrer">
              <ArrowUpRight size={16} /> LinkedIn
            </a>
            <Link href="/about">
              More about me <ArrowRight size={14} />
            </Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="visual-label">
            Interactive water study <span>01 / 01</span>
          </div>
          <div className="water-canvas">
            <HeroSection />
          </div>
          <div className="visual-caption">
            <span>Move your cursor across the surface</span>
            <span>Clear / fluid / alive</span>
          </div>
        </div>
      </section>
      <section className="tech-band">
        <div className="page-width tech-inner">
          <span className="tech-label">Working across the stack</span>
          <div className="tech-list">
            {techStrip.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        </div>
      </section>
      <section className="page-width intro-section">
        <div className="section-index">01 / 03</div>
        <div>
          <p className="kicker">The intersection</p>
          <h2>
            Where thoughtful engineering meets <em>curiosity.</em>
          </h2>
          <p className="section-lede">
            I&apos;m drawn to the space where complex systems become simple,
            useful experiences. My work spans the full product surface — and
            I&apos;m especially interested in the intelligence that makes
            software feel more human.
          </p>
          <Link className="text-link" href="/about">
            Read my approach <ArrowRight size={16} />
          </Link>
        </div>
      </section>
      <section className="page-width featured-section">
        <div className="section-heading">
          <div>
            <p className="kicker">Selected work</p>
            <h2>Built with intention.</h2>
          </div>
          <Link className="text-link" href="/projects">
            View all projects <ArrowRight size={16} />
          </Link>
        </div>
        <div className="project-grid home-grid">
          {projects.slice(0, 3).map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </section>
    </>
  );
}

export function ProjectCard({
  project,
  index = 0,
}: {
  project: (typeof projects)[number];
  index?: number;
}) {
  return (
    <motion.article
      className="project-card"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: index * 0.08 }}
    >
      <Link
        href={`/projects/${project.slug}`}
        className="project-art"
        style={{ background: project.color }}
      >
        {project.images[0] ? (
          <Image
            className="project-card-image"
            src={project.images[0].src}
            alt={project.images[0].alt}
            fill
            sizes="(max-width: 760px) 100vw, 33vw"
          />
        ) : (
          <div className="art-lines" />
        )}
        <span>{String(index + 1).padStart(2, "0")}</span>
        <ArrowUpRight className="art-arrow" />
      </Link>
      <div className="project-meta">
        <div>
          <span className="project-category">{project.category}</span>
          <h3>
            <Link href={`/projects/${project.slug}`}>{project.name}</Link>
          </h3>
        </div>
        <p>{project.description}</p>
      </div>
      <div className="tag-row">
        {project.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
    </motion.article>
  );
}

export function ProjectsPage() {
  const [filter, setFilter] = useState<"All Projects" | ProjectCategory>(
    "All Projects",
  );
  const filtered =
    filter === "All Projects"
      ? projects
      : projects.filter((p) => p.category === filter);
  const filters = [
    "All Projects",
    "AI & Machine Learning",
    "Full Stack",
    "Backend & Infrastructure",
  ] as const;
  return (
    <section className="page-width page-section">
      <div className="page-intro">
        <p className="kicker">02 / Portfolio</p>
        <h1>
          Selected <em>work.</em>
        </h1>
        <p className="lede">
          A collection of systems, products, and experiments exploring the edges
          of useful technology.
        </p>
      </div>
      <div className="filter-row" role="group" aria-label="Filter projects">
        {filters.map((item) => (
          <button
            key={item}
            className={filter === item ? "filter active" : "filter"}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="project-grid">
        {filtered.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}

export function AboutPage() {
  return (
    <section className="page-width page-section about-page">
      <div className="page-intro">
        <p className="kicker">03 / About</p>
        <h1>
          Engineer by trade.
          <br />
          <em>Curious by nature.</em>
        </h1>
      </div>
      <div className="about-layout">
        <div className="about-aside">
          <div className="portrait-mark">IB</div>
          <p>
            Information Systems
            <br />
            &amp; Software Engineering
          </p>
          <span className="aside-line" />
        </div>
        <div className="about-body">
          <p className="large-copy">
            I&apos;m an AI engineer and full-stack developer interested in the
            space where reliable systems and intelligent software meet.
          </p>
          <p>
            My work is grounded in a simple belief: the best products make
            complexity feel considered. I enjoy moving between backend
            architecture, data models, model workflows, and the details of the
            interface that bring everything together.
          </p>
          <p>
            Right now, I&apos;m exploring retrieval systems, machine learning
            fundamentals, and the craft of building AI features that are useful,
            explainable, and grounded in real application needs.
          </p>
          <div className="principles">
            <div>
              <span>01</span>
              <strong>Build from first principles</strong>
              <p>Understand the system before reaching for abstraction.</p>
            </div>
            <div>
              <span>02</span>
              <strong>Make complexity legible</strong>
              <p>Good engineering leaves people with clarity.</p>
            </div>
            <div>
              <span>03</span>
              <strong>Stay close to the user</strong>
              <p>Technical depth matters when it creates value.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="skills">
        <p className="kicker">Technical toolkit</p>
        <div className="skills-grid">
          {[
            [
              "Full Stack Development",
              "React · Next.js · TypeScript · JavaScript · Tailwind CSS · Laravel · PHP · REST APIs",
            ],
            [
              "AI & Machine Learning",
              "Python · PyTorch · TensorFlow · Neural networks · NLP · Embeddings · RAG · Model evaluation",
            ],
            [
              "Backend & Data",
              "PostgreSQL · MySQL/MariaDB · Database design · Authentication · API architecture · Data pipelines",
            ],
            [
              "Infrastructure & MLOps",
              "Docker · Git · CI/CD · MLflow · Model deployment · Monitoring fundamentals",
            ],
          ].map(([title, text]) => (
            <div className="skill-group" key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactPage() {
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  function copyEmail() {
    navigator.clipboard?.writeText(siteConfig.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }
  async function submitMessage(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setSent(false);
    setError("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          subject: formData.get("subject"),
          message: formData.get("message"),
        }),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || "Could not send your message.");
      }

      form.reset();
      setSent(true);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Could not send your message.",
      );
    } finally {
      setSending(false);
    }
  }
  return (
    <section className="page-width page-section contact-page">
      <div className="contact-grid">
        <div>
          <p className="kicker">04 / Contact</p>
          <h1>
            Let&apos;s build something <em>meaningful.</em>
          </h1>
          <p className="lede">
            Have a project in mind, or just want to talk about intelligent
            systems and thoughtful software? I&apos;d love to hear from you.
          </p>
          <div className="contact-details">
            <button onClick={copyEmail}>
              <Mail size={17} /> {copied ? "Email copied" : siteConfig.email}{" "}
              <Copy size={14} />
            </button>
            <a href={siteConfig.linkedin} target="_blank" rel="noreferrer">
              <ArrowUpRight size={17} /> LinkedIn <ArrowUpRight size={14} />
            </a>
            {siteConfig.githubProfiles.map((profile) => (
              <a
                key={profile.url}
                href={profile.url}
                target="_blank"
                rel="noreferrer"
              >
                <ArrowUpRight size={17} /> {profile.label}{" "}
                <ArrowUpRight size={14} />
              </a>
            ))}
            <span>
              <MapPin size={17} /> Based in Algeria · Working globally
            </span>
          </div>
        </div>
        <form
          className="contact-form"
          onSubmit={submitMessage}
        >
          <label>
            Name
            <input required name="name" placeholder="Your name" />
          </label>
          <label>
            Email
            <input
              required
              type="email"
              name="email"
              placeholder="you@example.com"
            />
          </label>
          <label>
            Subject
            <input
              required
              name="subject"
              placeholder="What can I help with?"
            />
          </label>
          <label>
            Message
            <textarea
              required
              name="message"
              rows={5}
              placeholder="Tell me a little about your project..."
            />
          </label>
          <button className="button button-primary" type="submit" disabled={sending}>
            {sending ? (
              <>Sending...</>
            ) : sent ? (
              <>
                <Check size={17} /> Message sent
              </>
            ) : (
              <>
                Send message <Send size={16} />
              </>
            )}
          </button>
          {sent && (
            <p className="form-note">
              Thanks — your message has been sent.
            </p>
          )}
          {error && <p className="form-error">{error}</p>}
        </form>
      </div>
    </section>
  );
}
