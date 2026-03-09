const loadMenuPage = () => {
    const content = document.getElementById("content");
    const heading = document.createElement("h1");
    const beverages = document.createElement("div");
    const sides = document.createElement("div");
    const mainDishes = document.createElement("div");

    heading.textContent = "Menu";

    beverages.innerHTML = `
    <h2>Beverages</h2>
    <div class="cards">
    <h3></h3>
    <p></p>
    <div class="prices"></div>
    </div>
    <div class="cards">
    <h3></h3>
    <p></p>
    <div class="prices"></div>
    </div>
    `

    sides.innerHTML = `
    <h2></h2>
    <div class="cards"></div>
    <div class="cards"></div>
    `

    mainDishes.innerHTML = `
    <h2></h2>
    <div class="cards"></div>
    <div class="cards"></div>
    <div class="cards"></div>
    `
}