export interface Project {
  id: string;
  name: string;
  description: string;
  tags: string[];
  image: string;
  url: string;
  downloads: string;
  type: string;
}

export const PROJECTS: Project[] = [
  {
    id: "bloodtrain",
    name: "BloodTrain Parasite",
    description:
      "No añade trenes. Añade parásitos rojos. Una infección agresiva que convierte el mundo en algo que no quieres recorrer de noche.",
    tags: ["Mobs", "Parásitos", "MCreator"],
    image:
      "https://media.forgecdn.net/avatars/thumbnails/1891/111/256/256/639182858861223388.png",
    url: "https://www.curseforge.com/minecraft/mc-mods/bloodtrain-parasite-infection",
    downloads: "3.5k",
    type: "Mod · Forge",
  },
  {
    id: "hivemind",
    name: "Hive Mind: Infection",
    description:
      "Una mente colmena que infecta tu mundo con parásitos. Inspirado en la tensión de Sculk Horde y Spore, con identidad propia.",
    tags: ["Mobs", "Infección", "1.20.1"],
    image:
      "https://media.forgecdn.net/avatars/thumbnails/1014/97/256/256/638539170202705921.png",
    url: "https://www.curseforge.com/minecraft/mc-mods/hivemind",
    downloads: "3.0k",
    type: "Mod · Forge",
  },
];
