async function Personaje(parametro) {
    const root = document.getElementById("root");

    try {
        const res = await fetch(`https://www.swapi.tech/api/people/${parametro}`);
        const data = await res.json();

        const person = data.result.properties; // 👈 datos reales del personaje

        root.innerHTML = `
        <section class="c-detalle">
            <h2>${person.name}</h2>
            <p><b>Gender:</b> ${person.gender}</p>
            <p><b>Skin color:</b> ${person.skin_color}</p>
            <p><b>Hair color:</b> ${person.hair_color}</p>
            <p><b>Height:</b> ${person.height} cm</p>
            <p><b>Eye color:</b> ${person.eye_color}</p>
            <p><b>Mass:</b> ${person.mass} kg</p>
        </section>
        `;
    } catch (error) {
        root.innerHTML = `<p>Error al cargar personaje</p>`;
        console.error(error);
    }
}

Personaje(1);
