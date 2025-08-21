// DOM elements
const planetLinks = document.querySelectorAll(".planet-nav a");
const planetImage = document.querySelector(".planet-image");
const planetName = document.querySelector(".planet-info h2");
const planetDescription = document.querySelector(".planet-info p");
const wikiLink = document.querySelector(".wiki-link");
const statBoxes = document.querySelectorAll(".stat-box");

// Function to update the UI
function updatePlanetInfo(planet) {
  planetImage.src = planet.image;
  planetImage.alt = planet.name;
  planetName.textContent = planet.name;
  planetDescription.textContent = planet.description;
  wikiLink.href = planet.wiki;
  statBoxes[0].querySelector("p").textContent = planet.rotation;
  statBoxes[1].querySelector("p").textContent = planet.revolution;
  statBoxes[2].querySelector("p").textContent = planet.radius;
  statBoxes[3].querySelector("p").textContent = planet.temperature;
}

// Fetch data
fetch("data/planets.json")
  .then((res) => res.json())
  .then((planets) => {
    // Default planet name (Earth)
    const defaultPlanetName = "Earth";

    planetLinks.forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();

        // Remove active from all
        planetLinks.forEach((lnk) => lnk.classList.remove("active"));
        link.classList.add("active");

        const selectedName = link.textContent.trim();
        const selectedPlanet = planets.find(
          (planet) => planet.name.toLowerCase() === selectedName.toLowerCase()
        );

        if (selectedPlanet) {
          updatePlanetInfo(selectedPlanet);
        }
      });
    });

    // 🟢 Load default (Earth) on page load
    const defaultPlanet = planets.find(
      (planet) => planet.name.toLowerCase() === defaultPlanetName.toLowerCase()
    );

    if (defaultPlanet) {
      updatePlanetInfo(defaultPlanet);
      const defaultLink = Array.from(planetLinks).find(
        (link) => link.textContent.trim().toLowerCase() === defaultPlanetName.toLowerCase()
      );
      if (defaultLink) {
        planetLinks.forEach((lnk) => lnk.classList.remove("active"));
        defaultLink.classList.add("active");
      }
    }
  })
  .catch((err) => {
    console.error("Error loading planets.json:", err);
  });
