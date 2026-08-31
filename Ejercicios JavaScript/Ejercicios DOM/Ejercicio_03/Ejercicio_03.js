//Ejercicio 3.1
const countries = ["Japón", "Nicaragua", "Suiza", "Australia", "Venezuela"];

const ulCountires = document.createElement("ul");

for (const country of countries) {
    const li = document.createElement("li");
    li.textContent = country;
    ul.appendChild(li);
    }

document.body.appendChild(ulCountries);

//Ejercicio 3.2
const removeMe = document.querySelector(".fn-remove-me");
removeMe.remove();

//Ejercicio 3.3
const cars = ["Mazda 6", "Ford fiesta", "Audi A4", "Toyota corola"];

const printHere = document.querySelector(
  '[data-function="printHere"]'
);

const ulCars = document.createElement("ul");

for (const car of cars) {
  const li = document.createElement("li");

  li.textContent = car;

  ulCars.appendChild(li);
}

printHere.appendChild(ulCars);

//Ejercicio 3.4
const countryCards = [
  {title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=1'},
  {title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=2'},
  {title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=3'},
  {title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=4'},
  {title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=5'}
];

for (const country of countryCards) {
  const div = document.createElement("div");
  const h4 = document.createElement("h4");
  const img = document.createElement("img");

  h4.textContent = country.title;
  img.src = country.imgUrl;

  div.appendChild(h4);
  div.appendChild(img);

  document.body.appendChild(div);
}

//Ejercicio 3.5
const removeLastButton = document.createElement("button");

removeLastButton.textContent = "Eliminar último";

document.body.appendChild(removeLastButton);

removeLastButton.addEventListener("click", () => {
  const cards = document.querySelectorAll(".country-card");

  if (cards.length > 0) {
    cards[cards.length - 1].remove();
  }
});

//Ejercicio 3.6
const cards = document.querySelectorAll(".country-card");

for (const card of cards) {
  const removeButton = document.createElement("button");

  removeButton.textContent = "Eliminar";

  removeButton.addEventListener("click", () => {
    card.remove();
  });

  card.appendChild(removeButton);
}