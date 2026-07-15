// Smooth Scrolling Navigation

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});


// Hire Me Button

const hireBtn = document.querySelector(".btn-dark");

if (hireBtn) {
    hireBtn.addEventListener("click", () => {

        const contactSection = document.querySelector("#contact");

        contactSection.scrollIntoView({
            behavior: "smooth"
        });

        alert("Thank you for visiting my portfolio! Please contact me below.");
    });
}


// Download CV Button

const cvBtn = document.querySelector(".btn");

if (cvBtn) {

    cvBtn.addEventListener("click", () => {

        window.open(
            "resume/Diwakar_Maurya_Resume.pdf",
            "_blank"
        );

    });

}


// Active Navbar Highlight

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href").includes(current)
        ) {
            link.classList.add("active");
        }

    });

});


// Scroll To Top Button

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";
topBtn.id = "topBtn";

document.body.appendChild(topBtn);

topBtn.style.cssText = `
position:fixed;
bottom:20px;
right:20px;
width:50px;
height:50px;
border:none;
border-radius:50%;
background:#0A7B83;
color:white;
font-size:24px;
cursor:pointer;
display:none;
z-index:999;
`;

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// Contact Form Submission

const form = document.querySelector("#contactForm");

if (form) {

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        alert(
            "Message Sent Successfully! I will contact you soon."
        );

        form.reset();
    });

}