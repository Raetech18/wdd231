const grid = document.querySelector("#scam-grid");
const dialog = document.querySelector("#scam-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogBody = document.querySelector("#dialog-body");
const channelFilter = document.querySelector("#channel-filter");
const savedOnly = document.querySelector("#saved-only");
const resultCount = document.querySelector("#result-count");
const storageKey = "safenaija-watchlist";
let scams = [];

function getSaved() {
    try {
        return JSON.parse(localStorage.getItem(storageKey)) || [];
    } catch {
        return [];
    }
}

function toggleSaved(id) {
    const saved = getSaved();
    const updated = saved.includes(id) ? saved.filter((item) => item !== id) : [...saved, id];
    localStorage.setItem(storageKey, JSON.stringify(updated));
}

function cardTemplate(scam, isSaved) {
    return `
        <article class="card">
            <h3>${scam.name}</h3>
            <p><strong>Channel:</strong> ${scam.channel}</p>
            <p><strong>Risk level:</strong> <span class="risk">${scam.risk}</span></p>
            <p>${scam.summary}</p>
            <div class="card-actions">
                <button class="button" type="button" data-action="details" data-id="${scam.id}">View details</button>
                <button class="button secondary" type="button" data-action="save" data-id="${scam.id}" aria-pressed="${isSaved}">
                    ${isSaved ? "Remove from watchlist" : "Save to watchlist"}
                </button>
            </div>
        </article>`;
}

function render() {
    const saved = getSaved();
    const shown = scams.filter((scam) =>
        (channelFilter.value === "all" || scam.channel === channelFilter.value) &&
        (!savedOnly.checked || saved.includes(scam.id)));

    grid.innerHTML = shown.length
        ? shown.map((scam) => cardTemplate(scam, saved.includes(scam.id))).join("")
        : "<p>No scams match. Try another filter.</p>";
    resultCount.textContent = `Showing ${shown.length} of ${scams.length} scams. Saved: ${saved.length}.`;
}

function openDetails(id) {
    const scam = scams.find((item) => item.id === id);
    const toList = (items) => items.map((item) => `<li>${item}</li>`).join("");

    dialogTitle.textContent = scam.name;
    dialogBody.innerHTML = `
        <p><strong>Channel:</strong> ${scam.channel} | <strong>Risk level:</strong> <span class="risk">${scam.risk}</span></p>
        <p>${scam.summary}</p>
        <h3>Warning signs</h3>
        <ul>${toList(scam.warnings)}</ul>
        <h3>How to stay safe</h3>
        <ul>${toList(scam.prevention)}</ul>`;
    dialog.showModal();
}

function fillFilter() {
    [...new Set(scams.map((scam) => scam.channel))].sort().forEach((channel) => {
        channelFilter.add(new Option(channel, channel));
    });
}

async function loadScams() {
    try {
        const response = await fetch("scripts/scams.json");
        if (!response.ok) {
            throw new Error(`Request failed with status ${response.status}`);
        }
        scams = await response.json();
        fillFilter();
        render();
    } catch (error) {
        grid.innerHTML = "<p>Sorry, the Scam Library could not load. Please try again later.</p>";
        console.error(error);
    }
}

grid.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) {
        return;
    }
    const id = Number(button.dataset.id);

    if (button.dataset.action === "details") {
        openDetails(id);
    } else {
        toggleSaved(id);
        render();
        grid.querySelector(`[data-action="save"][data-id="${id}"]`)?.focus();
    }
});

dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
        dialog.close();
    }
});

document.querySelector("#close-dialog").addEventListener("click", () => dialog.close());
channelFilter.addEventListener("change", render);
savedOnly.addEventListener("change", render);

loadScams();