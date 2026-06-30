// ===========================================
// Smooth Scroll
// ===========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            e.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});


// ===========================================
// Navbar Shadow on Scroll
// ===========================================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 20) {

        navbar.style.background = "rgba(255,255,255,.95)";
        navbar.style.backdropFilter = "blur(12px)";
        navbar.style.boxShadow = "0 8px 25px rgba(0,0,0,.08)";
        navbar.style.position = "fixed";
        navbar.style.padding = "18px 0";
        navbar.style.transition = ".35s";

    } else {

        navbar.style.background = "transparent";
        navbar.style.backdropFilter = "none";
        navbar.style.boxShadow = "none";
        navbar.style.position = "absolute";
        navbar.style.padding = "42px 0";

    }

});

// ===========================================
// Fade-in Animation on Scroll
// ===========================================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

        }

    });

}, {
    threshold: .15
});

document.querySelectorAll(".card, .testimonial-card").forEach(item => {

    item.style.opacity = "0";
    item.style.transform = "translateY(40px)";
    item.style.transition = ".8s ease";

    observer.observe(item);

});


// ===========================================
// Button Ripple Effect
// ===========================================

document.querySelectorAll(".btn").forEach(button => {

    button.addEventListener("click", function(e){

        const circle = document.createElement("span");

        const diameter = Math.max(this.clientWidth, this.clientHeight);

        circle.style.width = diameter + "px";
        circle.style.height = diameter + "px";

        circle.style.left = e.offsetX - diameter / 2 + "px";
        circle.style.top = e.offsetY - diameter / 2 + "px";

        circle.style.position = "absolute";
        circle.style.borderRadius = "50%";
        circle.style.background = "rgba(255,255,255,.4)";
        circle.style.transform = "scale(0)";
        circle.style.animation = "ripple .6s linear";
        circle.style.pointerEvents = "none";

        this.appendChild(circle);

        setTimeout(() => {
            circle.remove();
        }, 600);

    });

});


// ===========================================
// Cursor Parallax (Hero)
// ===========================================

const hero = document.querySelector(".hero");

hero.addEventListener("mousemove", (e)=>{

    const x = (window.innerWidth / 2 - e.clientX) / 50;
    const y = (window.innerHeight / 2 - e.clientY) / 50;

    hero.style.backgroundPosition = `${x}px ${y}px`;

});