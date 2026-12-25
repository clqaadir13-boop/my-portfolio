
function sayHello() {
    alert("Welcome to Abdulqaadir's Portfolio!");
}

console.log(
    "Abdulqaadir's Portfolio is working successfully!"
);

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll(
    "section, .skill-card, .project-card"
).forEach((element) => {
    element.classList.add("reveal");
    observer.observe(element);
});

const themeButton = document.getElementById("theme-toggle");

if (themeButton) {
    themeButton.addEventListener("click", () => {
        document.body.classList.toggle("light-mode");

        const isLight = document.body.classList.contains("light-mode");

        themeButton.textContent = isLight
            ? "🌙 Dark Mode"
            : "☀️ Light Mode";
    });
}
