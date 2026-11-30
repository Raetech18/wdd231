import { places } from "../data/discover.mjs";

const grid = document.querySelector("#discover-grid");

function buildCards() {
    places.forEach((place, index) => {
        const card = document.createElement("article");
        card.classList.add("card", `card${index + 1}`);

        const title = document.createElement("h2");
        title.textContent = place.name;

        const figure = document.createElement("figure");
        const img = document.createElement("img");
        img.src = place.image;
        img.alt = place.alt;
        img.width = 300;
        img.height = 200;
        img.loading = "lazy";
        figure.appendChild(img);

        const address = document.createElement("address");
        address.textContent = place.address;

        const description = document.createElement("p");
        description.textContent = place.description;

        const button = document.createElement("button");
        button.type = "button";
        button.textContent = "Learn more";
        button.addEventListener("click", () => {
            window.open(place.link, "_blank", "noopener");
        });

        card.append(title, figure, address, description, button);
        grid.appendChild(card);
    });
}

function showVisitMessage() {
    const message = document.querySelector("#visit-text");
    const lastVisit = Number(localStorage.getItem("lastVisit"));
    const now = Date.now();
    const msPerDay = 1000 * 60 * 60 * 24;

    if (!lastVisit) {
        message.textContent = "Welcome! Let us know if you have any questions.";
    } else {
        const days = Math.floor((now - lastVisit) / msPerDay);

        if (days < 1) {
            message.textContent = "Back so soon! Awesome!";
        } else if (days === 1) {
            message.textContent = "You last visited 1 day ago.";
        } else {
            message.textContent = `You last visited ${days} days ago.`;
        }
    }

    localStorage.setItem("lastVisit", now);
}

document.querySelector("#close-message").addEventListener("click", () => {
    document.querySelector("#visit-message").style.display = "none";
});

buildCards();
showVisitMessage();