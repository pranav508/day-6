document.getElementById("contactForm").addEventListener("submit", function (event) {
    event.preventDefault();

    let isValid = true;

    // name validation
    const name = document.getElementById("name").value.trim();
    const nameError = document.getElementById("nameError");
    if (name === "") {
        nameError.textContent = "Enter your name";
        isValid = false;
    } else {
        nameError.textContent = "";
    }

    // email validation
    const email = document.getElementById("email").value.trim();
    const emailError = document.getElementById("emailError");
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (email === "") {
        emailError.textContent = "Enter your Email";
        isValid = false;
    } else if (!email.match(emailPattern)) {
        emailError.textContent = "Enter a valid Email";
        isValid = false;
    } else {
        emailError.textContent = "";
    }

    // message validation
    const message = document.getElementById("message").value.trim();
    const messageError = document.getElementById("messageError");
    if (message === "") {
        messageError.textContent = "Enter your message";
        isValid = false;
    } else if (message.length < 10) {
        messageError.textContent = "Message must be at least 10 characters long";
        isValid = false;
    } else {
        messageError.textContent = "";
    }

    // success message
    const successMessage = document.getElementById("successMessage");
    if (isValid) {
        successMessage.textContent = "Message sent succesfully";
        document.getElementById("contactForm").reset();
    } else {
        successMessage.textContent = "";
    }
});
