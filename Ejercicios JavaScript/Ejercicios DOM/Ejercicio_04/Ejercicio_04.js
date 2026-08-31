//Ejercicio 4.1
const btn = document.querySelector('#btnToClick');

btn.addEventListener('click', (event) =>{
    console.log(event);
})

//Ejercicio 4.2
const focusInput = document.querySelector('.focus');

focusInput.addEventListener('focus', (event) => {
    console.log(event.target.value);
});

//Ejercicio 4.3
const valueInput = document.querySelector('.value');

valueInput.addEventListener('input', (event) => {
    console.log(event.target.value);
});

