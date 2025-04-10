import image1 from "@/assets/images/image13.jpg";
import image2 from "@/assets/images/image14.jpg";
import image3 from "@/assets/images/image15.jpg";

const paintings = [
  {
    id: 1,
    title: "Starry Night",
    artist: "Vincent van Gogh",
    description: "A swirling night sky over a quiet town.",
    location: "Museum of Modern Art, New York",
    style: "Post-Impressionism",
    museumId: 3,
    exhibition: "Modern Echoes",
    addedById: 1,
    imageSrc: image1,
  },
  {
    id: 2,
    title: "Mona Lisa",
    artist: "Leonardo da Vinci",
    description: "A portrait of a woman with a mysterious smile.",
    location: "Louvre Museum, Paris",
    style: "Renaissance",
    museumId: 1,
    exhibition: "Origins Unveiled",
    addedById: 2, // curator
    imageSrc: image2,
  },
  {
    id: 3,
    title: "Colorful Dreams",
    artist: "Modern Artist",
    description: "Abstract colors forming dynamic patterns.",
    location: "Tate Modern, London",
    style: "Abstract",
    museumId: 2,
    exhibition: "Silent Geometry",
    addedById: 2,
    imageSrc: image3,
  },
  {
    id: 4,
    title: "Sea Storm",
    artist: "Ivan Aivazovsky",
    description: "Raging waves under a dark sky.",
    location: "Prado Museum, Madrid",
    style: "Realism",
    museumId: 2,
    exhibition: "Fragments of Time",
    addedById: 1,
    imageSrc: image1,
  },
  {
    id: 5,
    title: "Faces of Time",
    artist: "Contemporary Artist",
    description: "Abstract expression of faces and time.",
    location: "Centre Pompidou, Paris",
    style: "Contemporary",
    museumId: 3,
    exhibition: "Chromatic Horizons",
    addedById: 2,
    imageSrc: image2,
  },

  {
    id: 6,
    title: "The Ninth Wave (1850)",
    artist: "Ivan Aivazovsky",
    description: "The Ninth Wave is a breathtaking seascape painting that captures the terrifying power and beauty of the ocean...",
    location: "Prado Museum (Madrid, Spain)",
    style: "Realism",
    exhibition: "Chromatic Horizons",
    addedById: 2,
    imageSrc: image2,
  },
];

export default paintings;
