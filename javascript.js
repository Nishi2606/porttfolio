/* ========== DARK MODE ============ */

const darkModeBtn = document.getElementById("darkModeBtn");

darkModeBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {

        darkModeBtn.textContent = "☀️ Light Mode";

    } else {

        darkModeBtn.textContent = "🌙 Dark Mode";

    }

});


/* ========== TYPING ANIMATION ========= */

const nameHeading = document.getElementById("typing-name");

const nameText = "Nishi Waghmare";

let characterIndex = 0;

nameHeading.textContent = "";


function typeName() {

    if (characterIndex < nameText.length) {

        nameHeading.textContent +=
            nameText.charAt(characterIndex);

        characterIndex++;

        setTimeout(typeName, 100);

    }

}


typeName();


/* ====== SCROLL TO TOP BUTTON ======= */

const topBtn = document.getElementById("topBtn");


window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});


topBtn.addEventListener("click", function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


/* ============ PROJECT FILTERING =========== */

const filterButtons =
    document.querySelectorAll(".filter-btn");

const projectCards =
    document.querySelectorAll(".project-card");


filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {


        /* Remove active from all buttons */

        filterButtons.forEach(function (btn) {

            btn.classList.remove("active");

        });


        /* Add active to clicked button */

        button.classList.add("active");


        /* Get selected category */

        const selectedFilter =
            button.getAttribute("data-filter");


        /* Show or hide projects */

        projectCards.forEach(function (card) {

            const category =
                card.getAttribute("data-category");


            if (
                selectedFilter === "all" ||
                category === selectedFilter
            ) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

});


/* ======== CONTACT FORM ======= */

const contactForm =
    document.getElementById("contactForm");


contactForm.addEventListener("submit", function (event) {

    /* Prevent page refresh */

    event.preventDefault();


    /* Get user's name */

    const name =
        document.getElementById("name").value;


    /* Show confirmation */

    alert(
        "Thank you, " +
        name +
        "! Your message has been submitted."
    );


    /* Clear the form */

    contactForm.reset();

});


/* ============== WELCOME MESSAGE ================= */
window.addEventListener("load", function () {

    console.log(
        "Welcome to Nishi Waghmare's Portfolio!"
    );

});