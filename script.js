
const menuButton = document.querySelector("#menu-toggle");
const menu = document.querySelector("#main-menu");

// Navigation menu
menuButton.addEventListener("click", function () {
    const isExpanded =
        menuButton.getAttribute("aria-expanded") === "true";

    menuButton.setAttribute("aria-expanded", String(!isExpanded));
    menu.hidden = isExpanded;
});

// Close menu after selecting a link
document.querySelectorAll("#main-menu a").forEach(function (link) {
    link.addEventListener("click", function () {
        menu.hidden = true;
        menuButton.setAttribute("aria-expanded", "false");
    });
});

// Form validation
const form = document.querySelector("#contact-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");
const formStatus = document.querySelector("#form-status");

function showError(input, errorId, message) {
    document.querySelector(errorId).textContent = message;
    input.setAttribute("aria-invalid", "true");
}

function clearError(input, errorId) {
    document.querySelector(errorId).textContent = "";
    input.setAttribute("aria-invalid", "false");
}

function validateField(input, errorId, fieldName) {
    if (input.value.trim() === "") {
        showError(input, errorId, fieldName + " is required.");
        return false;
    }

    if (input.type === "email" && !input.validity.valid) {
        showError(input, errorId, "Enter a valid email address.");
        return false;
    }

    clearError(input, errorId);
    return true;
}

// Clear errors when fields are corrected
nameInput.addEventListener("input", function () {
    validateField(nameInput, "#name-error", "Name");
});

emailInput.addEventListener("input", function () {
    validateField(emailInput, "#email-error", "Email");
});

messageInput.addEventListener("input", function () {
    validateField(messageInput, "#message-error", "Message");
});

form.addEventListener("submit", function (event) {
    event.preventDefault();

    formStatus.textContent = "";

    const nameValid = validateField(
        nameInput, "#name-error", "Name"
    );

    const emailValid = validateField(
        emailInput, "#email-error", "Email"
    );

    const messageValid = validateField(
        messageInput, "#message-error", "Message"
    );

    if (!nameValid) {
        nameInput.focus();
        return;
    }

    if (!emailValid) {
        emailInput.focus();
        return;
    }

    if (!messageValid) {
        messageInput.focus();
        return;
    }

    formStatus.textContent =
        "Thank you! Your form passed validation.";

    form.reset();

    clearError(nameInput, "#name-error");
    clearError(emailInput, "#email-error");
    clearError(messageInput, "#message-error");
});

// Bonus: Random fact API
const factButton = document.querySelector("#fact-button");
const factText = document.querySelector("#fact-text");

factButton.addEventListener("click", async function () {
    factText.textContent = "Loading a random fact...";

    try {
        const response = await fetch(
            "https://uselessfacts.jsph.pl/api/v2/facts/random"
        );

        if (!response.ok) {
            throw new Error("Unable to fetch fact.");
        }

        const data = await response.json();
        factText.textContent = data.text;

    } catch (error) {
        factText.textContent =
            "Sorry, a fact could not be loaded. Please try again.";
    }
});
