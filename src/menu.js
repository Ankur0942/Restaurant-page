const loadMenuPage = () => {
    const content = document.getElementById("content");
    const heading = document.createElement("h1");
    const beverages = document.createElement("div");
    const sides = document.createElement("div");
    const mainDishes = document.createElement("div");

    heading.textContent = "Menu";

    //push "menus" to content
    beverages.innerHTML = `
    <h2>Beverages</h2>
    <div class="cards">
    <h3>Honey Tea</h3>
    <p>A warm, sweet tea made with the highest quality honey and a bit of lemon to start your day off right!</p>
    <div class="prices">$2</div>
    </div>
    <div class="cards">
    <h3>Beary Tea</h3>
    <p>A comforting, almost filling, tea that is infused with the flavors of several kinds of berries. Best served cold, but can be served hot on request.</p>
    <div class="prices">$3</div>
    </div>
    `

    sides.innerHTML = `
    <h2>Sides</h2>
    <div class="cards">
    <h3>Toast and Jam</h3>
    <p>A slice of toast, your choice of bread, and our homemade blackberry or raspberry jam.</p>
    <div class="prices">$1</div>
    </div>
    <div class="cards">
    <h3>Fresh Fruit</h3>
    <p>A small bowl of fresh fruit, whatever we find at the market for the day.</p>
    <div class="prices">$3</div>
    </div>
    `

    mainDishes.innerHTML = `
    <h2>Main Dishes</h2>
    <div class="cards">
    <h3>Pancakes</h3>
    <p>A stack of homemade buttermilk pancakes, served with our locally sourced maple syrup.</p>
    <div class="prices">$4</div>
    </div>
    <div class="cards">
    <h3>French Toast</h3>
    <p>Two slices of the best french toast you will ever eat, served with our locally sourced maple syrup.</p>
    <div class="prices">$5</div>
    </div>
    <div class="cards">
    <h3>Beary Bowl</h3>
    <p>Get a big ole bowl of our berries! Side of honey is $1 extra.</p>
    <div class="prices">$7</div>
    </div>
    `

    //append
    content.appendChild(beverages);
    content.appendChild(sides);
    content.appendChild(mainDishes);
};

export default loadMenuPage;