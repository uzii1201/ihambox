"use client";

import { useState } from "react";
import { MODELS } from "@/data/models";

export function Models() {
  const [active, setActive] = useState(0);
  const current = MODELS[active];

  return (
    <section className="section-pad" id="modelos">
      <div className="container app-container">
        <div className="section-head reveal">
          <span className="app-eyebrow">Modelos 3D</span>
          <h2>
            En <span className="soft">3D.</span>
          </h2>
          <p className="lede">Una mirada directa a los modelos. Puedes rotarlos e inspeccionarlos.</p>
        </div>

        <div className="showcase-wrap reveal">
          <div className="showcase-viewer">
            <div className="viewer-tabs" role="tablist" aria-label="Seleccionar modelo">
              {MODELS.map((model, index) => (
                <button
                  key={model.id}
                  type="button"
                  role="tab"
                  aria-selected={active === index}
                  className={`viewer-tab ${active === index ? "active" : ""}`}
                  onClick={() => setActive(index)}
                >
                  {model.name}
                </button>
              ))}
            </div>
            <model-viewer
              src={current.src}
              alt={`Modelo 3D ${current.name} de iHamboxTeam`}
              camera-controls
              auto-rotate
              rotation-per-second="16deg"
              camera-orbit="35deg 75deg 72%"
              field-of-view="25deg"
              shadow-intensity="1"
              shadow-softness="0.9"
              exposure="1.05"
              environment-image="neutral"
              loading="lazy"
              disable-pan
              touch-action="pan-y"
            >
              <div slot="progress-bar" />
            </model-viewer>

          </div>

          <div className="showcase-info">
            <span className="section-label">Archivo GLB · vista 3D</span>
            <h3>{current.name}</h3>
            <p>{current.note}</p>
            <ul className="detail-list">
              <li>
                <span className="k">Herramienta</span>
                <span className="v">Blockbench</span>
              </li>
              <li>
                <span className="k">Formato</span>
                <span className="v">.glb / 3D</span>
              </li>
              <li>
                <span className="k">Uso</span>
                <span className="v">Minecraft &amp; Roblox</span>
              </li>
              <li>
                <span className="k">Índice</span>
                <span className="v">
                  {String(active + 1).padStart(2, "0")} / {String(MODELS.length).padStart(2, "0")}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
