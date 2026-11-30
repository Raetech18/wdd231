const labels = {
    fullname: "Full name",
    email: "Email address",
    scamtype: "Type of scam",
    dateseen: "Date it happened",
    amountlost: "Amount lost (naira)",
    description: "What happened"
};

const params = new URLSearchParams(window.location.search);
const list = document.querySelector("#submission");
const entries = Object.entries(labels).filter(([key]) => params.get(key));

if (entries.length === 0) {
    document.querySelector("#message").textContent = "No report details were found. Please submit the report form first.";
} else {
    entries.forEach(([key, label]) => {
        const term = document.createElement("dt");
        const detail = document.createElement("dd");
        term.textContent = label;
        detail.textContent = params.get(key);
        list.append(term, detail);
    });
}