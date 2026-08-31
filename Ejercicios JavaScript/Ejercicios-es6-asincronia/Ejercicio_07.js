//Ejercicio 7.1
const videogames = [
  {name: 'Final Fantasy VII', genders: ['RPG'], score: 9.5},
  {name: 'Assasins Creed Valhalla', genders: ['Aventura', 'RPG'], score: 4.5},
  {name: 'The Last of Us 2', genders: ['Acción', 'Aventura'], score: 9.8},
  {name: 'Super Mario Bros', genders: ['Plataforma'], score: 8.5},
  {name: 'Genshin Impact', genders: ['RPG', 'Aventura'], score: 7.5},
  {name: 'Legend of Zelda: Breath of the wild', genders: ['RPG'], score: 10},
];


// 1. Filtramos los videojuegos RPG

const rpgGames = videogames.filter((videogame) => {
  return videogame.genders.includes("RPG");
});


// 2. Sumamos sus puntuaciones

const totalScore = rpgGames.reduce((acc, videogame) => {
  return acc + videogame.score;
}, 0);


// 3. Calculamos la media

const average = totalScore / rpgGames.length;


// 4. Mostramos el resultado

console.log(average);