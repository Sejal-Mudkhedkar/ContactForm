
const form = document.getElementById("contact-form");
const result = document.getElementById("result");

form.addEventListener("submit", function(event){

    event.preventDefault();

    const name =
        document.getElementById("name").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const phone =
        document.getElementById("phone").value.trim();

    const message =
        document.getElementById("message").value.trim();

    if(
        name === "" ||
        email === "" ||
        phone === "" ||
        message === ""
    ){
        result.textContent =
            "Please fill in all fields.";
        result.style.color = "red";
        return;
    }

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email)){
        result.textContent =
            "Please enter a valid email address.";
        result.style.color = "red";
        return;
    }

    const phonePattern =
        /^[0-9]{10}$/;

    if(!phonePattern.test(phone)){
        result.textContent =
            "Phone number must be 10 digits.";
        result.style.color = "red";
        return;
    }

    result.textContent =
        "Form submitted successfully!";
    result.style.color = "green";

    form.reset();
});
