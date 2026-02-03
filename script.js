const form = document.getElementById("registerForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();
    validateForm();
});
function showError(input, message) {
    const small = input.parentElement.querySelector("small");
    input.classList.add("invalid");
    small.innerText = message;
}

function clearError(input) {
    const small = input.parentElement.querySelector("small");
    input.classList.remove("invalid");
    small.innerText = "";
}
function validateForm() {
    let valid = true;

    const fullname = document.getElementById("fullname");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");
    const phone = document.getElementById("phone");
    const terms = document.getElementById("terms");
    const gender = document.querySelector('input[name="gender"]:checked');

    if (fullname.value.trim() === "") {
        showError(fullname, "Full name is required");
        valid = false;
    } else clearError(fullname);

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value)) {
        showError(email, "Enter a valid email");
        valid = false;
    } else clearError(email);

    const passwordPattern = /^(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/;
    if (!passwordPattern.test(password.value)) {
        showError(password, "Password must be 8+ chars, number & special char");
        valid = false;
    } else clearError(password);

    if (password.value !== confirmPassword.value) {
        showError(confirmPassword, "Passwords do not match");
        valid = false;
    } else clearError(confirmPassword);

    if (!/^\d{10}$/.test(phone.value)) {
        showError(phone, "Phone must be 10 digits");
        valid = false;
    } else clearError(phone);

    const genderError = document.querySelector(".radio-group").nextElementSibling;
    if (!gender) {
        genderError.innerText = "Select gender";
        valid = false;
    } else genderError.innerText = "";

    if (!terms.checked) {
        showError(terms, "Accept terms & conditions");
        valid = false;
    } else clearError(terms);

    if (valid) {
        alert("Registration Successful!");
        form.reset();
        strengthText.innerText = "";
    }
}
const passwordInput = document.getElementById("password");
const strengthText = document.getElementById("strengthText");

passwordInput.addEventListener("input", function () {
    const value = passwordInput.value;

    if (value.length < 8) {
        strengthText.innerText = "Weak";
        strengthText.style.color = "red";
    } else if (value.match(/\d/) && value.match(/[!@#$%^&*]/)) {
        strengthText.innerText = "Strong";
        strengthText.style.color = "green";
    } else {
        strengthText.innerText = "Medium";
        strengthText.style.color = "orange";
    }
});
