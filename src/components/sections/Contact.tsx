import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { PROFILE } from "@/data/profile";

export function Contact() {
  return (
    <section className="section-pad" id="contacto">
      <div className="container app-container">
        <div className="contact-panel reveal">
          <div>
            <span className="app-eyebrow">Contacto</span>
            <h2>
              ¿Tienes una idea <span className="soft">rara y genial?</span>
            </h2>
            <p className="lede">
              Me interesa crear criaturas, modelos y mods con personalidad. Escríbeme o revisa mis proyectos en CurseForge.
            </p>
            <a className="contact-email" href={`mailto:${PROFILE.email}`}>
              <Mail size={16} /> {PROFILE.email}
            </a>
          </div>
          <div className="contact-actions">
            <a className="btn-moss" href={PROFILE.curseforgeUrl} target="_blank" rel="noopener noreferrer">
              Ver perfil en CurseForge <ArrowUpRight size={16} />
            </a>
            <a className="btn-ghost" href={`mailto:${PROFILE.email}`}>
              Enviar correo <Mail size={16} />
            </a>
            <a className="btn-ghost" href="#inicio">
              Volver arriba <ArrowUp size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
