//Ejercicio 8.1
const select = document.querySelector("#character-list");
const image = document.querySelector(".character-image");


const getCharacters = async () => {

    const response = await fetch(
        "https://thronesapi.com/api/v2/Characters"
    );

    const characters = await response.json();


    // Creamos los option

    for (const character of characters) {

        const option = document.createElement("option");

        option.textContent = character.fullName;
        option.value = character.id;

        select.appendChild(option);
    }


    // Escuchamos los cambios del select

    select.addEventListener("change", () => {

        const selectedCharacter = characters.find((character) => {
            return character.id === Number(select.value);
        });

        image.src = selectedCharacter.imageUrl;
        image.alt = selectedCharacter.fullName;

    });

};


getCharacters();

