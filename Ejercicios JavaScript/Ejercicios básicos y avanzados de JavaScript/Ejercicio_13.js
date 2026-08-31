//Ejercicio_13
const names = [
  'Peter',
  'Steve',
  'Tony',
  'Natasha',
  'Clint',
  'Logan',
  'Xabier',
  'Bruce',
  'Peggy',
  'Jessica',
  'Marc'
];

function nameFinder(nameList, nameToFind) {

  if (nameList.includes(nameToFind)) {

    const position = nameList.indexOf(nameToFind);

    return [true, position];

  } else {

    return false;

  }
}