const loadMenuPage = () => {
    const content = document.getElementById("content");

    const heading = document.createElement("h1");
    heading.textContent = "Our Menu";
    content.appendChild(heading);

    const snacks = document.createElement("div");
    snacks.innerHTML = `
    <h2>Snacks</h2>
    <div class="cards-grid">
      <div class="cards">
        <h3>Aloo Tikki Chaat</h3>
        <p>Crispy potato patties topped with chole, chutneys and sev. A Gully Bites classic.</p>
        <p class="price">₹60</p>
      </div>
      <div class="cards">
        <h3>Samosa (2 pcs)</h3>
        <p>Hand-folded and fried fresh every morning. Comes with green chutney and imli.</p>
        <p class="price">₹40</p>
      </div>
      <div class="cards">
        <h3>Bhel Puri</h3>
        <p>Puffed rice tossed with onions, tomatoes, raw mango and our house tamarind chutney.</p>
        <p class="price">₹50</p>
      </div>
    </div>
    `

    const mains = document.createElement("div");
    mains.innerHTML = `
    <h2>Mains</h2>
    <div class="cards-grid">
      <div class="cards">
        <h3>Pav Bhaji</h3>
        <p>Thick spiced vegetable mash served with two buttered pavs. Topped with raw onion and a squeeze of lime.</p>
        <p class="price">₹90</p>
      </div>
      <div class="cards">
        <h3>Egg Kathi Roll</h3>
        <p>Rumali roti rolled with a fried egg, onions, green chutney and a sprinkle of chaat masala.</p>
        <p class="price">₹80</p>
      </div>
      <div class="cards">
        <h3>Chole Bhature</h3>
        <p>Puffy deep-fried bhature with a bowl of spicy Punjabi chole. Heavy, filling, worth it.</p>
        <p class="price">₹110</p>
      </div>
    </div>
    `

    const drinks = document.createElement("div");
    drinks.innerHTML = `
    <h2>Drinks</h2>
    <div class="cards-grid">
      <div class="cards">
        <h3>Cutting Chai</h3>
        <p>Half a cup of strong ginger tea, the way it's meant to be had. Refill for ₹10.</p>
        <p class="price">₹20</p>
      </div>
      <div class="cards">
        <h3>Nimbu Pani</h3>
        <p>Fresh lime, cold water, kala namak. Simple and sharp — best thing on a hot Bengaluru afternoon.</p>
        <p class="price">₹30</p>
      </div>
      <div class="cards">
        <h3>Sweet Lassi</h3>
        <p>Thick curd blended with sugar and a pinch of cardamom. Comes in a clay cup.</p>
        <p class="price">₹50</p>
      </div>
    </div>
    `

    content.appendChild(snacks);
    content.appendChild(mains);
    content.appendChild(drinks);
};

export default loadMenuPage;