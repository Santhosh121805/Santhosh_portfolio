import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ExternalLink, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { projects } from "@/data/projects";
import type { Project } from "@/data/projects";

interface ProjectSceneProps {
  project: Project;
  index: number;
  reduceMotion: boolean;
}

const ProjectArt = ({ project }: { project: Project }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_top,hsl(var(--neon-aqua)/0.35),transparent_55%),linear-gradient(135deg,hsl(var(--dark-card)),hsl(var(--background)))] px-8 text-center"
        role="img"
        aria-label={`${project.title} project image unavailable`}
      >
        <span className="font-heading text-2xl font-bold text-neon md:text-4xl">{project.title}</span>
      </div>
    );
  }

  return (
    <img
      src={project.image}
      alt={`${project.title} project preview`}
      className="h-full w-full object-cover"
      onError={() => setFailed(true)}
    />
  );
};

const ProjectScene = ({ project, index, reduceMotion }: ProjectSceneProps) => {
  const titleId = `project-${project.id}-title`;
  const imageOnLeft = index % 2 === 0;

  return (
    <section
      aria-labelledby={titleId}
      className="project-scene relative h-[100svh] min-h-[560px] snap-start overflow-hidden bg-background"
    >
      <div className="projects-letterbox-top" aria-hidden="true" />
      <div className="projects-letterbox-bottom" aria-hidden="true" />
      <div className="projects-grain pointer-events-none absolute inset-0 z-20" aria-hidden="true" />

      <div className="relative z-10 mx-auto grid h-full max-w-[1600px] grid-cols-1 items-center gap-3 px-5 pb-16 pt-24 md:grid-cols-[minmax(0,1.18fr)_minmax(320px,0.82fr)] md:gap-10 md:px-12 md:pb-14 md:pt-28 lg:px-20">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
          viewport={{ amount: 0.5 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className={`relative flex min-h-0 items-center justify-center ${imageOnLeft ? "md:order-1" : "md:order-2"}`}
        >
          <div className="absolute h-[70%] w-[78%] rounded-full bg-neon/20 blur-3xl" aria-hidden="true" />
          <div className="relative h-[30vh] min-h-[210px] w-full max-w-[760px] overflow-hidden rounded-lg border border-neon/35 shadow-[0_0_55px_hsl(var(--neon-aqua)/0.22)] md:h-[58vh] md:max-h-[620px]">
            <ProjectArt project={project} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10" aria-hidden="true" />
          </div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 32 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ amount: 0.5 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className={`min-w-0 ${imageOnLeft ? "md:order-2" : "md:order-1"}`}
        >
          <div className="rounded-md bg-background/55 px-2 py-2 backdrop-blur-[2px] md:bg-transparent md:p-0">
            <h3
              id={titleId}
              className="font-heading text-[clamp(2.15rem,3vw,4.25rem)] font-bold leading-[0.82] tracking-[-0.055em] text-neon"
            >
              {project.title}
            </h3>
            <p className="mt-3 text-sm font-medium text-white md:mt-5 md:text-xl">{project.tagline}</p>

            <div className="mt-4 flex gap-3 md:mt-7">
              <Link
                to={`/project/${project.id}`}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-neon px-5 py-3 text-sm font-bold text-background shadow-[0_0_25px_hsl(var(--neon-aqua)/0.35)] transition-transform hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                View project <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-neon px-5 py-3 text-sm font-bold text-neon transition-colors hover:bg-neon/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Live demo <ExternalLink size={16} aria-hidden="true" />
              </a>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-white/25 pt-3 text-[10px] uppercase tracking-[0.16em] text-white/85 md:mt-8 md:grid-cols-3 md:text-xs">
              <div className="col-span-2 md:col-span-1">
                <span className="block text-neon">Stack</span>
                <span>{project.technologies.slice(0, 4).join(" / ")}</span>
              </div>
              <div>
                <span className="block text-neon">Role</span>
                <span>{project.role}</span>
              </div>
              <div>
                <span className="block text-neon">Year</span>
                <span>{project.year}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const MyProjects = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const sceneRefs = useRef<(HTMLElement | null)[]>([]);
  const [activeScene, setActiveScene] = useState(0);
  const [sectionInView, setSectionInView] = useState(false);
  const reduceMotion = Boolean(useReducedMotion());

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const updateActiveScene = () => {
      const sectionRect = section.getBoundingClientRect();
      const sectionCenter = sectionRect.top + sectionRect.height / 2;
      let closestIndex = 0;
      let closestDistance = Number.POSITIVE_INFINITY;

      sceneRefs.current.forEach((scene, index) => {
        if (!scene) return;
        const rect = scene.getBoundingClientRect();
        const distance = Math.abs(rect.top + rect.height / 2 - sectionCenter);
        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });

      setActiveScene(closestIndex);
    };

    const sectionObserver = new IntersectionObserver(
      ([entry]) => setSectionInView(entry.isIntersecting),
      { threshold: 0.08 }
    );
    sectionObserver.observe(section);
    section.addEventListener("scroll", updateActiveScene, { passive: true });
    updateActiveScene();

    return () => {
      sectionObserver.disconnect();
      section.removeEventListener("scroll", updateActiveScene);
    };
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="projects-scroll-snap h-[100svh] snap-y snap-proximity overflow-y-auto overflow-x-hidden"
    >
      {sectionInView && (
        <>
          <div
            aria-hidden="true"
            className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-2 rounded-md border border-neon/30 bg-background/85 px-3 py-2 backdrop-blur md:flex"
          >
            <span className="text-[10px] tracking-[0.25em] text-neon">SCENE</span>
            <span className="font-heading text-sm font-bold text-white">
              {String(activeScene + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
            </span>
          </div>
          <div
            aria-hidden="true"
            className="fixed right-3 top-24 z-40 rounded-full border border-neon/40 bg-background/90 px-3 py-1 text-[10px] font-bold tracking-[0.18em] text-neon backdrop-blur md:hidden"
          >
            {String(activeScene + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
          </div>
        </>
      )}

      {projects.map((project, index) => (
        <div
          key={project.id}
          className="snap-start"
          ref={(node) => {
            sceneRefs.current[index] = node;
          }}
        >
          <ProjectScene project={project} index={index} reduceMotion={reduceMotion} />
        </div>
      ))}
    </section>
  );
};

export default MyProjects;
