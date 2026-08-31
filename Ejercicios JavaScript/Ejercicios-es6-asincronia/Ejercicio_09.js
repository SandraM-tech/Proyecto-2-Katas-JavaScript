//Ejercicio 9.1
const image = document.querySelector(".random-image");

const getRandomPokemon = async () => {

  const randomNumber = Math.floor(Math.random() * 151) + 1;

  const url = `https://pokeapi.co/api/v2/pokemon/${randomNumber}`;

  const response = await fetch(url);

  const pokemon = await response.json();

  image.src = pokemon.sprites.front_default;
};

getRandomPokemon();