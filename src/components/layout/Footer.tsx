import { PROFILE } from "@/data/profile";

export function Footer() {
  return (
    <footer>
      <div className="container app-container">
        <div className="footer-inner">
          <div>
            <span className="footer-brand">
              iHambox<span>.</span>
            </span>
            <p className="footer-note">
              Modder de Minecraft &amp; Roblox · Modelado, texturizado y programación.<br />
              <a className="footer-email" href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            </p>
          </div>
          <div className="footer-right">
            <div className="footer-links">
              <a href="#proyectos">Proyectos</a>
              <a href="#stack">Stack</a>
              <a href="#modelos">Modelos</a>
              <a href={PROFILE.curseforgeUrl} target="_blank" rel="noopener noreferrer">
                CurseForge
              </a>
            </div>
            <span className="footer-copy">© 2026 {PROFILE.name}. Portafolio personal.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
