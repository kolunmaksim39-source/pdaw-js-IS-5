const form = document.getElementById("orderForm");

const nameInput = document.getElementById("name");
const addressInput = document.getElementById("address");
const phoneInput = document.getElementById("phone");

const agreement = document.getElementById("agreement");
const submitBtn = document.getElementById("submitBtn");

const nameError = document.getElementById("nameError");
const addressError = document.getElementById("addressError");
const phoneError = document.getElementById("phoneError");

const success = document.getElementById("success");

function validateName() {

    const value = nameInput.value.trim();

    if (value.length < 3) {

        nameInput.classList.add("invalid");

        nameError.textContent =
        "Numele trebuie sa contina minimum 3 caractere";

        return false;
    }

    nameInput.classList.remove("invalid");
    nameError.textContent = "";

    return true;
}

function validateAddress() {

    const value = addressInput.value.trim();

    if (value.length < 10) {

        addressInput.classList.add("invalid");

        addressError.textContent =
        "Adresa trebuie sa contina minimum 10 caractere";

        return false;
    }

    addressInput.classList.remove("invalid");
    addressError.textContent = "";

    return true;
}

function validatePhone() {

    const value = phoneInput.value.trim();

    if (!/^\d{9}$/.test(value)) {

        phoneInput.classList.add("invalid");

        phoneError.textContent =
        "Telefonul trebuie sa contina exact 9 cifre";

        return false;
    }

    phoneInput.classList.remove("invalid");
    phoneError.textContent = "";

    return true;
}

agreement.addEventListener("change", function() {

    submitBtn.disabled = !agreement.checked;

});

nameInput.addEventListener("input", validateName);

addressInput.addEventListener("input", validateAddress);

phoneInput.addEventListener("input", validatePhone);

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const nameValid = validateName();

    const addressValid = validateAddress();

    const phoneValid = validatePhone();

    if (!agreement.checked) {
        return;
    }

    if (nameValid && addressValid && phoneValid) {

        form.classList.add("hidden");

        success.classList.remove("hidden");

        document.getElementById("successMessage").textContent =
        nameInput.value.trim() + ", pizza ajunge în 40 de minute.";

    }

});