"use client";

import Script from "next/script";
import { ArrowDownRight, ArrowUpRight, Box, Brush, Code2 } from "lucide-react";
import { PROFILE } from "@/data/profile";

export function Home() {
  return (
    <header className="hero" id="inicio">
      <Script
        type="module"
        src="https://ajax.googleapis.com/ajax/libs/model-viewer/3.5.0/model-viewer.min.js"
        strategy="afterInteractive"
      />
      <div className="container app-container">
        <div className="row align-items-center g-4 g-xl-5">
          <div className="col-lg-6">
            <div className="reveal">
              <p className="app-eyebrow">Portafolio personal</p>
              <h1 className="hero-title">
                <span className="line">Criaturas,</span>
                <span className="line">
                  texturas <span className="italic">&amp; código.</span>
                </span>
              </h1>
              <p className="hero-lead">
                Soy {PROFILE.name}, modder de Minecraft y creador en Roblox. Diseño criaturas y experiencias con identidad propia, desde el modelo y la textura hasta su comportamiento en juego.
              </p>
              <div className="hero-meta">
                <span><Box size={14} />Modelado 3D</span>
                <span><Brush size={14} />Texturizado</span>
                <span><Code2 size={14} />Programación</span>
              </div>
              <div className="d-flex flex-wrap gap-3">
                <a className="btn-moss" href="#proyectos">
                  Ver proyectos <ArrowDownRight size={16} />
                </a>
                <a className="btn-ghost" href={PROFILE.curseforgeUrl} target="_blank" rel="noopener noreferrer">
                  Perfil en CurseForge <ArrowUpRight size={16} />
                </a>
              </div>
              <div className="hero-stats">
                <div className="stat">
                  <span className="num">4<span>+</span></span>
                  <span className="label">Proyectos publicados</span>
                </div>
                <div className="stat">
                  <span className="num">6.8k<span>+</span></span>
                  <span className="label">Descargas totales</span>
                </div>
                <div className="stat">
                  <span className="num">2<span></span></span>
                  <span className="label">Plataformas</span>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="hero-visual reveal reveal-d2">
              <div className="model-frame">
                <model-viewer
                  src="/models/model_1.glb"
                  alt="Modelo 3D creado por iHamboxTeam"
                  camera-controls
                  auto-rotate
                  rotation-per-second="18deg"
                  camera-orbit="35deg 75deg 72%"
                  min-camera-orbit="auto auto 55%"
                  max-camera-orbit="auto auto 115%"
                  field-of-view="25deg"
                  shadow-intensity="1.1"
                  shadow-softness="0.8"
                  exposure="1.05"
                  environment-image="neutral"
                  loading="eager"
                  disable-pan
                  touch-action="pan-y"
                >
                  <div slot="progress-bar" />
                </model-viewer>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
