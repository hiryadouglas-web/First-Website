document.addEventListener("DOMContentLoaded", function () {
    const form = document.querySelector("form");
    if (!form) return;

    const fields = {
        name: document.getElementById("name"),
        surname: document.getElementById("surname"),
        email: document.getElementById("email"),
        message: document.getElementById("message"),
    };

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function showError(input, text) {
        clearError(input);
        input.classList.add("input-error");
        const msg = document.createElement("span");
        msg.className = "error-message";
        msg.style.color = "red";
        msg.style.fontSize = "0.85em";
        msg.textContent = text;
        input.insertAdjacentElement("afterend", msg);
    }

    function clearError(input) {
        input.classList.remove("input-error");
        const next = input.nextElementSibling;
        if (next && next.classList.contains("error-message")) next.remove();
    }

    function validate() {
        let valid = true;

        Object.values(fields).forEach(clearError);

        if (fields.name.value.trim().length < 2) {
            showError(fields.name, "Please enter your first name.");
            valid = false;
        }
        if (fields.surname.value.trim().length < 2) {
            showError(fields.surname, "Please enter your last name.");
            valid = false;
        }
        if (!emailPattern.test(fields.email.value.trim())) {
            showError(fields.email, "Please enter a valid email address.");
            valid = false;
        }
        if (fields.message.value.trim().length < 10) {
            showError(fields.message, "Your message should be at least 10 characters.");
            valid = false;
        }
        return valid;
    }

    Object.values(fields).forEach(function (input) {
        input.addEventListener("input", function () {
            clearError(input);
        });
    });

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        if (!validate()) return;

        const data = {
            name: fields.name.value.trim(),
            surname: fields.surname.value.trim(),
            email: fields.email.value.trim(),
            message: fields.message.value.trim(),
        };

        const whatsappNumber = "256770867643";
        const text =
            "Hello, I'm " + data.name + " " + data.surname + ".\n" +
            "Email: " + data.email + "\n\n" +
            data.message;

        const url = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(text);
        window.open(url, "_blank");

        const success = document.createElement("p");
        success.className = "success-message";
        success.style.color = "green";
        success.innerHTML =
            "Thank you, " + data.name + "! WhatsApp should open with your message ready. " +
            "Press <strong>Send</strong> there to deliver it. " +
            '<a href="' + url + '" target="_blank">Click here if it didn\'t open</a>.';
        form.replaceWith(success);
    });
});
const NUMBER = "256770867643";
const openWhatsApp = (text) =>
    window.open(`https://wa.me/${NUMBER}?text=${encodeURIComponent(text)}`, "_blank");

// Book Now buttons
document.querySelectorAll("button").forEach((btn) =>
    btn.addEventListener("click", () =>
        openWhatsApp("Hello, I'd like to book a hair appointment.\n\nDate:\nTime:\nLocation:\nService:")
    )
);

// Contact form
const form = document.querySelector("form");
if (form) {
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const { name, surname, email, message } = Object.fromEntries(new FormData(form));

        if (!name.trim() || !surname.trim() || !message.trim() || !/^\S+@\S+\.\S+$/.test(email)) {
            alert("Please fill in all fields with a valid email.");
            return;
        }

        openWhatsApp(`Hello, I'm ${name} ${surname}.\nEmail: ${email}\n\n${message}`);
        form.reset();
    });
}