//Ejercicio 2.1
const divVacio = document.createElement("div");
document.body.appendChild(divVacio);

//Ejercicio 2.2
const divConP = document.createElement("div");
const parrafo = document.createElement("p");

divConP.appendChild(parrafo);
document.body.appendChild(divConP);

//Ejercicio 2.3
const divConParrafos = document.createElement("div");

for(let i= 0; i<6; i++) {
    const p = document.createElement("p");
    divConParrafos.appendChild(p);
}

document.body.appendChild(divConParrafos);

//Ejercicio 2.4
const pDinamico = document.createElement("p");
pDinamico.textContent = "Soy dinánico!";
document.body.appendChild(pDinamico);

//Ejercicio 2.5
const h2 = document.querySelector(".fn-insert-here");
h2.textContent = "Wubba Lubba dub dub";

//Ejercicio 2.6
const apps = ["Facebook", "Netflix", "Instagram", "Snapchat", "Twitter"];

const ul = document.createElement("ul");

for (const app of apps) {
    const li = document.createElement("li");
    li.textContent = app;
    ul.appendChild(li);
}

document.body.appendChild(ul);

//Ejercicio 2.7
const elementosAEliminar = document.querySelectorAll(".fn-remove-me");

for (const elemento of elementosAEliminar) {
    elemento.remove();
}


//Ejercicio 2.8
const divs = document.querySelectorAll("div");

const pEnMedio = document.createElement("p");
pEnMedio.textContent = "Voy en medio!";

divs[0].after(pEnMedio);

//Ejercicio 2.9
const divsInsertHere = document.querySelectorAll("div.fn-insert-here");

for (const div of divsInsertHere) {
    const p = document.createElement("p");
    p.textContent = "Voy dentro!";
    div.appendChild(p);
}