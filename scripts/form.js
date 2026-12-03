const year = document.querySelector("#currentyear")
document.getElementById("lastModified").textContent = document.lastModified
const today = new Date();

year.innerHTML = `<span>${today.getFullYear()}</span > `;


const products = [
    {
        id: "fc-1888",
        name: "flux capacitor",
        averagerating: 4.5
    },
    {
        id: "fc-2050",
        name: "power laces",
        averagerating: 4.7
    },
    {
        id: "fs-1987",
        name: "time circuits",
        averagerating: 3.5
    },
    {
        id: "ac-2000",
        name: "low voltage reactor",
        averagerating: 3.9
    },
    {
        id: "jj-1969",
        name: "warp equalizer",
        averagerating: 5.0
    }
];

const element = document.querySelector("#product");

if (element) {
    products.forEach(product => {
        const option = document.createElement("option");

        option.value = product.id;
        option.textContent = product.name;

        element.appendChild(option);
    })
}

const reviewCount = document.querySelector("#reviewCount");

if (reviewCount) {
    let count = localStorage.getItem("currentCount");

    if (count == null) {
        count = 0;
    }
    count++;

    localStorage.setItem("currentCount", count);
    document.querySelector("#reviewCount").textContent = count;
}