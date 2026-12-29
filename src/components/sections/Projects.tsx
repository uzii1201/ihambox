import { ArrowUpRight, Download } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { PROFILE } from "@/data/profile";

export function Projects() {
  return (
    <section className="section-pad" id="proyectos">
      <div className="container app-container">
        <div className="section-head reveal">
          <div className="head-row">
            <div>
              <span className="app-eyebrow">Proyectos seleccionados</span>
              <h2>
                Mods con <span className="soft">personalidad propia.</span>
              </h2>
            </div>
            <p className="lede">
              Una muestra de lo que he publicado en CurseForge. Criaturas, infecciones y mundos que no piden permiso.
            </p>
          </div>
        </div>

        <div className="row g-4">
          {PROJECTS.map((project) => (
            <div className="col-md-6" key={project.id}>
              <article className="project-card project-card--horizontal reveal">
                <div className="project-media">
                  <span className="project-type">{project.type}</span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.image}
                    alt={`Icono del mod ${project.name}`}
                    loading="lazy"
                    width={256}
                    height={256}
                  />
                </div>
                <div className="project-body">
                  <div className="project-top">
                    <h3>{project.name}</h3>
                    <span className="project-downloads" title="Descargas totales">
                      <Download size={13} />
                      {project.downloads}
                    </span>
                  </div>
                  <p className="project-desc">{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <a className="project-link" href={project.url} target="_blank" rel="noopener noreferrer">
                    Ver en CurseForge <ArrowUpRight size={14} />
                  </a>
                </div>
              </article>
            </div>
          ))}
        </div>

        <div className="mt-3 reveal">
          <a className="btn-ghost" href={PROFILE.curseforgeUrl} target="_blank" rel="noopener noreferrer">
            Ver todos los proyectos en CurseForge <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
