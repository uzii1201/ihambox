export interface Tool {
  icon: "cpu" | "layers" | "terminal";
  name: string;
  note: string;
}

export const TOOLS: Tool[] = [
  { icon: "cpu", name: "Blockbench", note: "Modelado y animación 3D de entidades, bloques y props." },
  { icon: "layers", name: "Geckolib API", note: "Animaciones y renderizado de entidades en mods de Minecraft." },
  { icon: "terminal", name: "Lua / Luau", note: "Scripting y lógica de juego para experiencias en Roblox." },
  { icon: "terminal", name: "Java / Forge", note: "Desarrollo de mods, mecánicas y comportamientos." },
  { icon: "layers", name: "MCreator", note: "Prototipado y construcción de mods." },
  { icon: "cpu", name: "Texturizado", note: "Pixel art, UVs y paletas para criaturas y objetos." },
];
