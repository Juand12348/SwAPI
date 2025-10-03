async function PersonajeConInfo(id) {
  const root = document.getElementById("root");

  try {
    // Traer personaje
    const res = await fetch(`https://www.swapi.tech/api/people/${id}`);
    const data = await res.json();
    const person = data.result.properties;

    // Traer planeta
    let planeta = "Desconocido";
    if (person.homeworld) {
      const resPlaneta = await fetch(person.homeworld);
      const dataPlaneta = await resPlaneta.json();
      planeta = dataPlaneta.result.properties.name;
    }

    // Especie → si no tiene, asumimos Humano
    let especie = "Humano";
    if (person.species && person.species.length > 0) {
      const resEspecie = await fetch(person.species[0]);
      const dataEspecie = await resEspecie.json();
      especie = dataEspecie.result.properties.name;
    }

    // Render
    root.innerHTML = `
      <section class="c-detalle">
        <h2>${person.name}</h2>
        <p><b>Especie:</b> ${especie}</p>
        <p><b>Planeta de origen:</b> ${planeta}</p>
        <p><b>Género:</b> ${person.gender}</p>
        <p><b>Altura:</b> ${person.height} cm</p>
        <p><b>Color de ojos:</b> ${person.eye_color}</p>
      </section>
    `;
  } catch (error) {
    root.innerHTML = `<p>Error al cargar personaje</p>`;
    console.error(error);
  }
}

PersonajeConInfo(2); // Luke Skywalker
