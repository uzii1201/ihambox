export interface ModelItem {
  id: string;
  name: string;
  src: string;
  note: string;
}

export const MODELS: ModelItem[] = [
  {
    id: "model-1",
    name: "Modelo 01",
    src: "/models/model_1.glb",
    note: "Modelo original creado en Blockbench. Forma, proporción y detalle pensados para funcionar dentro del lenguaje visual de Minecraft. Cada pieza fue colocada a mano para que la silueta se lea bien tanto de cerca como en el mundo del juego.",
  },
  {
    id: "model-2",
    name: "Modelo 02",
    src: "/models/model_2.glb",
    note: "Segundo modelo del repertorio, pensado para probar formas y materiales distintos. Se puede rotar para revisar el acabado de las texturas y la estructura del modelo.",
  },
];
