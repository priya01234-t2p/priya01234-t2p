
function toggleMenu() {
    document.getElementById("navLinks")
        .classList.toggle("active");
}

function sendMessage(event) {
    event.preventDefault();

    let name = document.getElementById("name").value;

    document.getElementById("response").innerText =
        "Thank you " + name +
        "! Your message has been received in this demo.";

    document.querySelector("form").reset();
}
