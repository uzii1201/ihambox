import { Cpu, Layers, Terminal } from "lucide-react";
import { TOOLS } from "@/data/stack";

const toolIconMap = {
  cpu: Cpu,
  layers: Layers,
  terminal: Terminal,
} as const;

export function Stack() {
  return (
    <section className="section-pad" id="stack">
      <div className="container app-container">
        <div className="section-head reveal">
          <span className="app-eyebrow">Stack &amp; lenguajes</span>
          <h2>
            Herramientas del <span className="soft">oficio.</span>
          </h2>
        </div>

        <div className="tool-grid reveal">
          {TOOLS.map((tool) => {
            const Icon = toolIconMap[tool.icon];
            return (
              <div className="tool-card" key={tool.name}>
                <div className="tool-card-head">
                  <Icon size={17} />
                  <span>{tool.name}</span>
                </div>
                <p>{tool.note}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
