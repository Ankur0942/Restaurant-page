const loadHomePage = () => {
    const content = document.getElementById("content");
    const heading = document.createElement("h1");
    heading.textContent = "Deb's Gully Bites"
    
    content.appendChild(heading);
}

export default loadHomePage;