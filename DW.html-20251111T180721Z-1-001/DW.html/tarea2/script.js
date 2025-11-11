const correosSection = document.querySelector(".correos");
const apiURL = "https://jsonplaceholder.typicode.com/users";

async function getCorreos() {
    const res = await fetch(apiURL);
    const correos = await res.json();
    return correos;
}

async function renderCorreos() {
    const correos = await getCorreos();
    let template = "";
    correos.forEach((correo) => {
        template += `
<div class="correo">
<h3>${correo.name}</h3>
<p>${correo.email}°C</p>
</div>
`;
    });
    correosSection.innerHTML = template;
}
renderCorreos()