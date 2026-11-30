// ADD A LEVEL: drop an image in assets/pibbles/ and add one line below.
// stains = how many dirty stains this pibble starts with.
const LEVELS = [
  { id: "Pibble", name: "Pibble", image: "assets/pibbles/pibble.jpg", stains: 5 },
  { id: "Ceeble",  name: "Ceeble",  image: "assets/pibbles/pibblealien.webp", stains: 7 },
  { id: "Noctibble",   name: "Noctibble",   image: "assets/pibbles/Evil_Pibble.jpg", stains: 9 },
  { id: "Hamibble",   name:"Hamibble",  image:"assets/pibbles/Hamburger.jpg", stains: 12},
  { id: "Emo", name:"Emo Pibble", image:"assets/pibbles/emo.jpg", stains: 15},
  { id: "Cbtis", name:"Pibble Exitoso", image:"assets/pibbles/cbtis45.png", stains: 18},
  {id : "Uas", name:"Pibble Fracasado", image:"assets/pibbles/uas.png", stains:20}
];
const STAIN_IMAGES = ["assets/stains/stain1.png", "assets/stains/stain2.png", "assets/stains/stain3.png"];
const START_WATER = 2;       // liters
const WATER_PER_SECOND = 0.6; // liters used per second while water is running
