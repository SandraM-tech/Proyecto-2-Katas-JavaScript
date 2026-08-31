//Ejercicio 2.1
const pointsList = [32, 54, 21, 64, 75, 43];

const pointsListCopy = [...pointsList];

console.log(pointsListCopy);

//Ejercicio 2.2
const toy = {
  name: 'Bus laiyiar',
  date: '20-30-1995',
  color: 'multicolor'
};

const toyCopy = {...toy};

console.log(toyCopy);

//Ejercicio 2.3
const pointsList = [32, 54, 21, 64, 75, 43];

const pointsLis2 = [54, 87, 99, 65, 32];

const allPoints = [
  ...pointsList,
  ...pointsLis2
];

console.log(allPoints);

//Ejercicio 2.3
const pointsList = [32, 54, 21, 64, 75, 43];

const pointsLis2 = [54, 87, 99, 65, 32];

const allPoints = [
  ...pointsList,
  ...pointsLis2
];

console.log(allPoints);

//Ejercicio 2.4
const toy = {
  name: 'Bus laiyiar',
  date: '20-30-1995',
  color: 'multicolor'
};

const toyUpdate = {
  lights: 'rgb',
  power: ['Volar like a dragon', 'MoonWalk']
};

const newToy = {
  ...toy,
  ...toyUpdate
};

console.log(newToy);

//Ejercicio 2.5
const colors = [
  'rojo',
  'azul',
  'amarillo',
  'verde',
  'naranja'
];

const newColors = [
  ...colors.slice(0, 2),
  ...colors.slice(3)
];

console.log(newColors);


