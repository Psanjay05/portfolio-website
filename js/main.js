console.log("Portfolio initialized");
// =========================
// Mobile Navigation
// =========================

const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    navToggle.setAttribute("aria-expanded", isOpen);

});

// =========================
// Close Mobile Menu
// =========================

document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        navToggle.setAttribute("aria-expanded","false");

    });

});

// =========================
// Smooth Scroll
// =========================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        target.scrollIntoView({

            behavior:"smooth"

        });

    });

});

// =========================
// Active Navigation
// =========================

const sections = document.querySelectorAll("section");

const navItems = document.querySelectorAll(".nav-link");

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            const id = entry.target.getAttribute("id");

            navItems.forEach(link=>{

                link.classList.toggle(

                    "active-link",

                    link.getAttribute("href") === `#${id}`

                );

            });

        }

    });

},{threshold:.5});

sections.forEach(section=>observer.observe(section));