const loadAboutPage = () => {
    const content = document.getElementById("content");

    const heading = document.createElement("h1");
    heading.textContent = "About Us";
    content.appendChild(heading);

    const story = document.createElement("div");
    story.classList.add("about-block");
    story.innerHTML = `
    <h2>How It Started</h2>
    <p>Gully Bites started in 2019 from a small handcart outside Yeshwanthpur metro station. 
    The idea was straightforward — street food you actually trust, made fresh in front of you, 
    priced the way street food should be.</p>
    <p>Three years later we moved into a small shop on Old Town Road. The handcart is still 
    outside though. Some habits are hard to break.</p>
    `

    const values = document.createElement("div");
    values.classList.add("about-block");
    values.innerHTML = `
    <h2>What We Care About</h2>
    <p><strong>No reheating.</strong> Everything is cooked fresh when you order it.</p>
    <p><strong>No shortcuts on hygiene.</strong> We get inspected every month and the results 
    are pinned on the wall inside — go check them yourself.</p>
    <p><strong>Fair prices.</strong> We haven't raised prices since 2021 and we don't plan to.</p>
    `

    const visit = document.createElement("div");
    visit.classList.add("about-block");
    visit.innerHTML = `
    <h2>Come Find Us</h2>
    <p>123 Old Town Road, Yeshwanthpur, Bengaluru — 560022</p>
    <p>Open daily from 7am to 10pm. We get busy between 12pm and 2pm so either come early 
    or be ready to wait a bit.</p>
    <p>No reservations. No delivery. Come in person.</p>
    `

    content.appendChild(story);
    content.appendChild(values);
    content.appendChild(visit);
};

export default loadAboutPage;