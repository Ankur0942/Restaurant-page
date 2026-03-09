const loadHomePage = () => {
    const content = document.getElementById("content");
    const heading = document.createElement("h1");
    const tagline = document.createElement("div");
    const workingHours = document.createElement("div");
    const address = document.createElement("div");

    heading.textContent = "Mr Deb's Gully Bites";

    tagline.textContent = "Real Street. Real Taste. The atmosphere and customer service make you feel like you are dieting in Street food! This is exactly the kind of place that I like to return to again and again."

    workingHours.innerHTML = `
    <h3>Hours</h3>
    <div class="hours">
    <p>Sunday: 8am - 8pm</p>
    <p>Monday: 6am - 6pm</p>
    <p>Tuesday: 6am - 6pm</p>
    <p>Wednesday: 6am - 6pm</p>
    <p>Thursday: 6am - 10pm</p>
    <p>Friday: 6am - 10pm</p>
    <p>Saturday: 8am - 10pm</p>
    </div>
    `
    address.textContent = "123 Old Town Road, Yeshwanthpur";

    content.appendChild(heading);
    content.appendChild(tagline);
    content.appendChild(workingHours);
    content.appendChild(address);
};

export default loadHomePage;