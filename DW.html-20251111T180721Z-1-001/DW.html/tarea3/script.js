const personajesSection = document.querySelector(".personajes");
const apiURL = "https://swapi.dev/api/people/";

async function getPersonajes() {
    const res = await fetch(apiURL);
    const personajes = await res.json();
    return personajes.results;
}

async function renderPersonajes() {
    const personajes = await getPersonajes();
    let template = "";
    personajes.forEach((personaje) => {
        template += `
        <div class="personaje">
            <h3>${personaje.name}</h3>
            <p>Gender: ${personaje.gender}</p>
            <p>Birth Year: ${personaje.birth_year}</p>
            <p>Height: ${personaje.height} cm</p>
        </div>
        `;
    });
    personajesSection.innerHTML = template;
}

renderPersonajes();
