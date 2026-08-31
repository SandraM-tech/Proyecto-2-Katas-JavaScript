//Ejercicio 4.1
const ages = [22, 14, 24, 55, 65, 21, 12, 13, 90];

const adultAges = ages.filter((age) => {
  return age > 18;
});

console.log(adultAges);

//Ejercicio 4.2
const ages = [22, 14, 24, 55, 65, 21, 12, 13, 90];

const evenAges = ages.filter((age) => {
  return age % 2 === 0;
});

console.log(evenAges);

//Ejercicio 4.3
const streamers = [
  { name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft' },
  { name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends' },
  { name: 'Reven', age: 43, gameMorePlayed: 'League of Legends' },
  { name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us' }
];

const lolStreamers = streamers.filter((streamer) => {
  return streamer.gameMorePlayed === "League of Legends";
});

console.log(lolStreamers);

//Ejercicio 4.4
const streamers = [
  { name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft' },
  { name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends' },
  { name: 'Reven', age: 43, gameMorePlayed: 'League of Legends' },
  { name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us' }
];

const streamersWithU = streamers.filter((streamer) => {
  return streamer.name.includes("u");
});

console.log(streamersWithU);