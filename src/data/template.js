export const getTemplateStyle = (styleClass) => {
  switch (styleClass) {
    case "classic":
      return { description: "Clean white text, no style", style: "text-white font-medium text-lg drop-shadow-[2px_2px_4px_rgba(0,0,0,0.8)]", color: "bg-blue-500" };
    case "backdrop":
      return { description: "White on dark semi-transparent", style: "text-white font-semibold text-lg bg-black/80 px-4 py-2 rounded-lg shadow-lg", color: "bg-purple-500" };
    case "highlight":
      return { description: "Black on yellow highlight", style: "text-black font-semibold text-lg bg-yellow-400 px-3 py-1 rounded-md shadow-lg", color: "bg-yellow-500" };
    case "glow":
      return { description: "Neon glow subtitle text", style: "text-yellow-300 font-bold text-lg drop-shadow-[0_0_15px_rgba(250,204,21,0.8)] animate-pulse", color: "bg-orange-500" };
    case "mono":
      return { description: "Monospaced typewriter style", style: "text-white font-mono text-lg drop-shadow-[2px_2px_4px_rgba(0,0,0,0.8)] tracking-wider", color: "bg-green-500" };
    default:
      return { description: "Clean white text, no style", style: "text-white font-medium text-lg drop-shadow-[2px_2px_4px_rgba(0,0,0,0.8)]", color: "bg-gray-500" };
  }
};

// Define your templates array using getTemplateStyle
const templatesData = [
{ id: 1, name: "Classic", cost: 0, preview: "Clean white text, no style", styleClass: "classic" },
  { id: 2, name: "Backdrop", cost: 200, preview: "White on dark semi-transparent", styleClass: "backdrop" },
  { id: 3, name: "Highlight", cost: 300, preview: "Black on yellow highlight", styleClass: "highlight" },
  { id: 4, name: "Glow", cost: 250, preview: "Neon glow subtitle text", styleClass: "glow" },
  { id: 5, name: "Mono", cost: 100, preview: "Monospaced typewriter style", styleClass: "mono" },
];

export default templatesData;
