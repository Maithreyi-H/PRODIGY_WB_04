const text = ["Web Developer", "Frontend Designer", "Data Enthusiast"];
let i = 0, j = 0;
let current = "", isDeleting = false;
function type() {
    current = text[i];
    document.querySelector(".typing").textContent = current.substring(0, j);
    if (!isDeleting && j < current.length) {
        j++;
    } else if (isDeleting && j > 0) {
        j--;
    } else {
        isDeleting = !isDeleting;
        if (!isDeleting) i = (i + 1) % text.length;
    }
    setTimeout(type, isDeleting ? 50 : 100);
}
type();
document.getElementById("themeToggle").onclick = () => {
    document.body.classList.toggle("light");
};
window.addEventListener("scroll", () => {
    document.querySelectorAll(".reveal").forEach(el => {
        const top = el.getBoundingClientRect().top;
        if (top < window.innerHeight - 50) {
            el.classList.add("active");
        }
    });
});