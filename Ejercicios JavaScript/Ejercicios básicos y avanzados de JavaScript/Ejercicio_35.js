//Ejercicio_35
const mutants = [
  { name: 'Wolverine', power: 'regeneration' },
  { name: 'Magneto', power: 'magnetism' },
  { name: 'Professor X', power: 'telepathy' },
  { name: 'Jean Grey', power: 'telekinesis' },
  { name: 'Rogue', power: 'power absorption' },
  { name: 'Storm', power: 'weather manipulation' },
  { name: 'Mystique', power: 'shape-shifting' },
  { name: 'Beast', power: 'superhuman strength' },
  { name: 'Colossus', power: 'steel skin' },
  { name: 'Nightcrawler', power: 'teleportation' }
];

function findMutantByPower(mutants, power) {

  const foundMutants = [];

  for (const mutant of mutants) {

    if (mutant.power === power) {
      foundMutants.push(mutant);
    }

  }

  if (foundMutants.length > 0) {
    return `Se encontraron ${foundMutants.length} mutante(s) con el poder ${power}.`;
  } else {
    return `No se encontraron mutantes con el poder ${power}.`;
  }
}

console.log(findMutantByPower(mutants, "telepathy"));
console.log(findMutantByPower(mutants, "flying"));