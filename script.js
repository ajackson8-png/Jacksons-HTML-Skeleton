// =====================================
// MILESTONE 4 - JAVASCRIPT
// Albert Jackson Portfolio
// =====================================


// =====================================
// 1. MOBILE NAVIGATION
// =====================================

const menuButton = document.querySelector("#menu-toggle");
const navigation = document.querySelector("#site-nav");

if (menuButton && navigation) {

    // Open and close the mobile menu
    menuButton.addEventListener("click", function () {

        const isOpen = navigation.classList.toggle("nav-open");

        menuButton.setAttribute("aria-expanded", String(isOpen));

        menuButton.textContent = isOpen ? "Close Menu" : "Menu";

    });

    // Close menu after selecting a link
    navigation.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navigation.classList.remove("nav-open");

            menuButton.setAttribute("aria-expanded", "false");

            menuButton.textContent = "Menu";

        });

    });

    // Close menu with Escape
    document.addEventListener("keydown", function (event) {

        if (
            event.key === "Escape" &&
            navigation.classList.contains("nav-open")
        ) {

            navigation.classList.remove("nav-open");

            menuButton.setAttribute("aria-expanded", "false");

            menuButton.textContent = "Menu";

            menuButton.focus();

        }

    });

}


// =====================================
// 2. CONTACT FORM VALIDATION
// =====================================

const contactForm = document.querySelector("#contact-form");

if (contactForm) {

    // Select form fields
    const nameInput = document.querySelector("#full-name");
    const emailInput = document.querySelector("#email");
    const messageInput = document.querySelector("#message");

    // Select error messages
    const nameError = document.querySelector("#name-error");
    const emailError = document.querySelector("#email-error");
    const messageError = document.querySelector("#message-error");
    const reasonError = document.querySelector("#reason-error");

    const formStatus = document.querySelector("#form-status");

    const reasonInputs = document.querySelectorAll(
        'input[name="reason"]'
    );


    // =====================================
    // NAME VALIDATION
    // =====================================

    function validateName() {

        if (nameInput.value.trim() === "") {

            nameError.textContent = "Please enter your full name.";

            nameInput.setAttribute("aria-invalid", "true");

            return false;

        }

        nameError.textContent = "";

        nameInput.setAttribute("aria-invalid", "false");

        return true;

    }


    // =====================================
    // EMAIL VALIDATION
    // =====================================

    function validateEmail() {

        const emailValue = emailInput.value.trim();

        if (
            emailValue === "" ||
            !emailInput.validity.valid
        ) {

            emailError.textContent =
                "Please enter a valid email address.";

            emailInput.setAttribute("aria-invalid", "true");

            return false;

        }

        emailError.textContent = "";

        emailInput.setAttribute("aria-invalid", "false");

        return true;

    }


    // =====================================
    // REASON VALIDATION
    // =====================================

    function validateReason() {

        const selectedReason = document.querySelector(
            'input[name="reason"]:checked'
        );

        if (!selectedReason) {

            reasonError.textContent =
                "Please select a reason for contacting me.";

            reasonInputs.forEach(function (radio) {

                radio.setAttribute("aria-invalid", "true");

            });

            return false;

        }

        reasonError.textContent = "";

        reasonInputs.forEach(function (radio) {

            radio.setAttribute("aria-invalid", "false");

        });

        return true;

    }


    // =====================================
    // MESSAGE VALIDATION
    // =====================================

    function validateMessage() {

        if (messageInput.value.trim() === "") {

            messageError.textContent =
                "Please enter a message.";

            messageInput.setAttribute("aria-invalid", "true");

            return false;

        }

        messageError.textContent = "";

        messageInput.setAttribute("aria-invalid", "false");

        return true;

    }


    // =====================================
    // 3. CLEAR ERRORS WHEN CORRECTED
    // =====================================

    nameInput.addEventListener("input", function () {

        validateName();

    });

    emailInput.addEventListener("input", function () {

        validateEmail();

    });

    messageInput.addEventListener("input", function () {

        validateMessage();

    });

    reasonInputs.forEach(function (radio) {

        radio.addEventListener("change", function () {

            validateReason();

        });

    });


    // =====================================
    // 4. FORM SUBMISSION
    // =====================================

    contactForm.addEventListener("submit", function (event) {

        // Prevent the page from reloading
        event.preventDefault();

        // Validate all required fields
        const nameValid = validateName();

        const emailValid = validateEmail();

        const reasonValid = validateReason();

        const messageValid = validateMessage();


        // Stop submission if any field is invalid
        if (
            !nameValid ||
            !emailValid ||
            !reasonValid ||
            !messageValid
        ) {

            formStatus.textContent =
                "Please fix the errors before submitting.";

            // Focus the first field with an error
            if (!nameValid) {

                nameInput.focus();

            } else if (!emailValid) {

                emailInput.focus();

            } else if (!reasonValid) {

                reasonInputs[0].focus();

            } else {

                messageInput.focus();

            }

            return;

        }


        // Display successful validation message
        formStatus.textContent =
            "Your form passed validation! Thank you for contacting me. This demonstration form does not send messages.";


        // Reset the form
        contactForm.reset();

        // Clear errors and reset accessibility states
        nameError.textContent = "";
        nameInput.setAttribute("aria-invalid", "false");

        emailError.textContent = "";
        emailInput.setAttribute("aria-invalid", "false");

        messageError.textContent = "";
        messageInput.setAttribute("aria-invalid", "false");

        reasonError.textContent = "";

        reasonInputs.forEach(function (radio) {

            radio.setAttribute("aria-invalid", "false");

        });

    });

}
