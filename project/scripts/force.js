const hamburger = document.querySelector("#hamburger");
const sabers = document.querySelector("#sabers");

hamButton.addEventListener("click", () => {
    menu.classList.toggle("open");

    if (menu.classList.contains("open")) {
        hamburger.style.display = "none";
        sabers.style.display = "inline";
    }
    else {
        hamburger.style.display = "inline";
        sabers.style.display = "none";
    }

});

const year = document.querySelector("#currentyear")
document.getElementById("lastModified").textContent = document.lastModified
const today = new Date();

year.innerHTML = `<span>${today.getFullYear()}</span > `;


const reviewCount = document.querySelector("#reviewCount");
const form = document.querySelector("form");

if (reviewCount) {
    let count = localStorage.getItem("currentCount")
    if (count == null) {
        count = 0;
    }

    reviewCount.textContent = count;

}

if (form) {
    form.addEventListener("submit", () => {

        let count = localStorage.getItem("currentCount");

        if (count == null) {
            count = 0;
        }
        count++;

        localStorage.setItem("currentCount", count);
    });
}

const fighting = [
    {
        form: "Shii-Cho",
        figure: "Kit Fisto",
        side: "Jedi"
    },
    {
        form: "Makashi",
        figure: "Count Dooku",
        side: "Sith"
    },
    {
        form: "Soresu",
        figure: "Obi-Wan Kenobi",
        side: "Jedi"
    },
    {
        form: "Ataru",
        figure: "Yoda",
        side: "Jedi"
    },
    {
        form: "Shien & Djem So",
        figure: "Darth Vader",
        side: "Sith"
    },
    {
        form: "Niman",
        figure: "Darth Maul",
        side: "Sith"
    },
    {
        form: "Juyo",
        figure: "Mace Windu",
        side: "Jedi"
    }
];

const featuredForm = document.querySelector("#featuredForm");
const sithUsers = fighting.filter(form => form.side === "Sith");
const jediUsers = fighting.filter(form => form.side === "Jedi");

if (featuredForm) {
    const ranIndex = Math.floor(Math.random() * fighting.length);
    const ranForm = fighting[ranIndex];

    featuredForm.innerHTML = `<h3>${ranForm.form}</h3>
    <p>User: ${ranForm.figure}</p>
    <p>${ranForm.side}</p>
    <p>Total Listed Jedi Practitioners: ${jediUsers.length}</p>
    <p>Total Listed Sith Practitioners: ${sithUsers.length}</p>
    `;

}