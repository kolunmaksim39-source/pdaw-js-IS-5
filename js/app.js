const form = 
document.getElementrById("orderForm");

const nameInput = 
document.getElementrById("name");
const nameInput = 
document.getElementrById("address");
const nameInput = 
document.getElementrById("phone");

const agreement = 
document.getElementrById("agreement");
const submitBtn = 
document.getElementrById("submitBtn");

const nameError =
document.getElementrById("nameError");
const addressError =
document.getElementrById("addressError");
const phoneError =
document.getElementrById("phoneError");

const success =
document.getElementrById("success");

function validateName() {
    const value =
    nameInput.value.trim();

    if (value.length < 3) {
        nameInput.classList.add("invalid");
            nameError.textContent = "Numele trenuie sa contina minimum 3 caractere";
            return false;
    }

    nameInput.classList.remove("invalid");
        nameError.textContent = "";

    return true
}

function validatePhone() {
    const value =
    phoneInput.value.trim();

    if (!/^\d{9}$/.test(value)) {
        phoneInput.classList.add("invalid");
        phoneError.textContent =
        "Telefonul trebuie să conțină exact 9 cifre";
        return false;
    }

    phoneInput.classList.remove("invalid");
    phoneError.textContent =
    "";

    return true;
}

agreement.addEventListener("change", function() {
    submitBtn.disabled =
    !agreement.checked;
});

nameInput.addEventListener("input", validateName);
addressInput.addEventListener("input", validateAddress);
phoneInput.addEventListener("input", validatePhone);
