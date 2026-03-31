async function loadComponent(id, file) {
    const res = await fetch(file);
    const data = await res.text();
    document.getElementById(id).innerHTML = data;
}

window.addEventListener("DOMContentLoaded", () => {
    loadComponent("header", "components/header.html");
    loadComponent("footer", "components/footer.html");
});
const links = document.querySelectorAll(".navbar a");
links.forEach(link => {
    if (link.href === window.location.href) {
        link.style.color = "#00f7ff";
    }
});