function organizeShoes(shoes) {
  const pares = [];

  // Se compara cada bota con toda slas demás
  for (let i = 0; i < shoes.length; i++) {
    for (let j = i + 1; j < shoes.length; j++) {

      // Si ya fue usada entonces la saltamos
      if (shoes[i].usado || shoes[j].usado) continue;

      // Si son de la misma talla y diferente tipo entonces significa que son par
      if (shoes[i].size === shoes[j].size && shoes[i].type !== shoes[j].type) {
        pares.push(shoes[i].size);

        // Se ponen como usado = true para que no las emparejes de nuevo
        shoes[i].usado = true;
        shoes[j].usado = true;
        break;
      }
    }
  }
  return pares;
}



// Ejemplos de funcionamiento

const shoes1 = [
  { type: "I", size: 38 },
  { type: "R", size: 38 },
  { type: "R", size: 42 },
  { type: "I", size: 41 },
  { type: "I", size: 42 },
];
console.log(organizeShoes(shoes1)); // [38, 42]

const shoes2 = [
  { type: "I", size: 38 },
  { type: "R", size: 38 },
  { type: "I", size: 38 },
  { type: "I", size: 38 },
  { type: "R", size: 38 },
];
console.log(organizeShoes(shoes2)); // [38, 38]

const shoes3 = [
  { type: "I", size: 38 },
  { type: "R", size: 36 },
  { type: "R", size: 42 },
  { type: "I", size: 41 },
  { type: "I", size: 43 },
];
console.log(organizeShoes(shoes3)); // []
