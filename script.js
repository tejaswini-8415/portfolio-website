// Smooth scrolling
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href"))
        .scrollIntoView({ behavior: "smooth" });
    });
});

// Contact form validation
function submitForm() {
    let name = document.getElementById("name").value;

    if (name === "") {
        alert("Please enter your name");
    } else {
        alert("Thank you, " + name + "!");
    }
}

// Scroll to top button
let topBtn = document.getElementById("topBtn");

window.onscroll = function() {
    if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
};

topBtn.onclick = function() {
    window.scrollTo({ top: 0, behavior: "smooth" });
};