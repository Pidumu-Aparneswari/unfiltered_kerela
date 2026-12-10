// ======================================
// 1. TIME-BASED GREETING
// ======================================

const greetingElement = document.getElementById("greeting");

const currentHour = new Date().getHours();

if (currentHour < 12) {

    greetingElement.textContent =
        "GOOD MORNING — YOUR KERALA JOURNEY AWAITS";

} else if (currentHour < 17) {

    greetingElement.textContent =
        "GOOD AFTERNOON — YOUR KERALA JOURNEY AWAITS";

} else {

    greetingElement.textContent =
        "GOOD EVENING — YOUR KERALA JOURNEY AWAITS";

}


// ======================================
// 2. AUTOMATIC FOOTER YEAR
// ======================================

document.getElementById("currentYear").textContent =
    new Date().getFullYear();


// ======================================
// 3. EXPERIENCE ARRAY
// ======================================

const experiences = [

    {
        name: "Munnar Tea Trails",

        category: "HILLS & NATURE",

        description:
            "Walk through rolling tea gardens and breathe in the cool mountain air.",

        price: 1499,

        image:
            "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=800&q=80",

        alt: "Green tea plantations across the hills of Munnar"
    },

    {
        name: "Alleppey Backwaters",

        category: "WATER & SLOW LIVING",

        description:
            "Discover peaceful canals, village life and beautiful backwater views.",

        price: 2499,

        image:
            "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80",

        alt: "Traditional houseboat on Kerala backwaters"
    },

    {
        name: "Wayanad Wilderness",

        category: "ADVENTURE",

        description:
            "Explore forest landscapes, scenic viewpoints and refreshing waterfalls.",

        price: 1799,

        image:
            "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=800&q=80",

        alt: "Sunlight falling through a lush green forest"
    },

    {
        name: "Kerala Village Life",

        category: "LOCAL CULTURE",

        description:
            "Spend time in a village and experience everyday traditions and crafts.",

        price: 999,

        image:
            "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=800&q=80",

        alt: "Traditional architecture surrounded by greenery"
    },

    {
        name: "Taste of Kerala",

        category: "FOOD & FLAVOURS",

        description:
            "Discover local spices and enjoy traditional Kerala dishes.",

        price: 799,

        image:
            "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80",

        alt: "Traditional Indian meal served on a plate"
    },

    {
        name: "Cultural Kerala",

        category: "ART & HERITAGE",

        description:
            "Discover classical art forms, local stories and living traditions.",

        price: 1299,

        image:
             "https://images.unsplash.com/photo-1604608672516-5c1f2f4b2f0d?auto=format&fit=crop&w=800&q=80",


        alt: "Traditional Indian cultural performance"
    }

];


// ======================================
// 4. GENERATE EXPERIENCE CARDS
// ======================================

const experienceGrid =
    document.getElementById("experienceGrid");

experiences.forEach((experience, index) => {

    const card = document.createElement("article");

    card.className = "experience-card";

    card.innerHTML = `

        <img
            src="${experience.image}"
            alt="${experience.alt}"
            loading="lazy">

        <div class="card-body">

            <span class="card-category">
                ${experience.category}
            </span>

            <h3>
                ${experience.name}
            </h3>

            <p>
                ${experience.description}
            </p>

            <div class="card-bottom">

                <span class="card-price">
                    ₹${experience.price.toLocaleString("en-IN")}
                    <small>/ person</small>
                </span>

                <button
                    type="button"
                    class="add-button"
                    data-index="${index}">

                    ADD TO TRIP +

                </button>

            </div>

        </div>

    `;

    experienceGrid.appendChild(card);

});


// ======================================
// 5. ADD TO CART FUNCTIONALITY
// ======================================

let cartCount = 0;

const cartCountElement =
    document.getElementById("cartCount");

const cartMessage =
    document.getElementById("cartMessage");


experienceGrid.addEventListener("click", (event) => {

    if (event.target.classList.contains("add-button")) {

        const selectedIndex =
            Number(event.target.dataset.index);

        const selectedExperience =
            experiences[selectedIndex];

        cartCount++;

        cartCountElement.textContent = cartCount;

        cartMessage.textContent =
            `${selectedExperience.name} added to your trip list.`;

    }

});


// ======================================
// 6. DARK AND LIGHT THEME
// ======================================

const themeToggle =
    document.getElementById("themeToggle");


themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const darkModeOn =
        document.body.classList.contains("dark");

    themeToggle.textContent =
        darkModeOn ? "☀" : "☾";

    themeToggle.setAttribute(
        "aria-label",
        darkModeOn
            ? "Switch to light theme"
            : "Switch to dark theme"
    );

});


// ======================================
// 7. MOBILE NAVIGATION
// ======================================

const menuToggle =
    document.getElementById("menuToggle");

const navLinks =
    document.getElementById("navLinks");


menuToggle.addEventListener("click", () => {

    const isOpen =
        navLinks.classList.toggle("open");

    menuToggle.setAttribute(
        "aria-expanded",
        isOpen
    );

    menuToggle.textContent =
        isOpen ? "✕" : "☰";

});


navLinks.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.textContent = "☰";

    });

});


// ======================================
// 8. ENQUIRY FORM VALIDATION
// ======================================

const enquiryForm =
    document.getElementById("enquiryForm");


enquiryForm.addEventListener("submit", (event) => {

    event.preventDefault();


    const name =
        document.getElementById("visitorName").value.trim();

    const email =
        document.getElementById("visitorEmail").value.trim();

    const message =
        document.getElementById("visitorMessage").value.trim();


    const nameError =
        document.getElementById("nameError");

    const emailError =
        document.getElementById("emailError");

    const messageError =
        document.getElementById("messageError");

    const formStatus =
        document.getElementById("formStatus");


    // Clear previous messages

    nameError.textContent = "";

    emailError.textContent = "";

    messageError.textContent = "";

    formStatus.textContent = "";


    let isValid = true;


    // Email validation pattern

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    // Name validation

    if (name.length < 3) {

        nameError.textContent =
            "Please enter at least 3 characters.";

        isValid = false;

    }


    // Email validation

    if (!emailPattern.test(email)) {

        emailError.textContent =
            "Please enter a valid email address.";

        isValid = false;

    }


    // Message validation

    if (message.length < 10) {

        messageError.textContent =
            "Please enter at least 10 characters.";

        isValid = false;

    }


    // Successful validation

    if (isValid) {

        formStatus.textContent =
            `Thank you, ${name}! Your demo enquiry has been checked successfully.`;

        enquiryForm.reset();

    }

});


// ======================================
// 9. BACK TO TOP BUTTON
// ======================================

const backToTop =
    document.getElementById("backToTop");


window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        backToTop.classList.add("visible");

    } else {

        backToTop.classList.remove("visible");

    }

});


// ======================================
// 10. EXTERNAL LINK CONFIRMATION
// ======================================

document.querySelectorAll(".external-link").forEach((link) => {

    link.addEventListener("click", (event) => {

        const shouldContinue = confirm(
            "You are leaving Kerala Unfiltered. Do you want to continue?"
        );

        if (!shouldContinue) {

            event.preventDefault();

        }

    });

});


// ======================================
// 11. WELCOME ALERT
// ======================================

if (!sessionStorage.getItem("keralaWelcomeShown")) {

    alert(
        "Welcome to Kerala Unfiltered — Experience the Real Kerala!"
    );

    sessionStorage.setItem(
        "keralaWelcomeShown",
        "yes"
    );

}