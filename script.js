function showAlert() {
    alert("Hello! Welcome to my website!");
    console.log("Home button clicked");
}

function showAbout() {
    alert("This is the About page!");
    console.log("About button clicked");
}

function showPortfolio() {
    alert("These are my projects!");
    console.log("Portfolio button clicked");
}

function validateForm() {
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var message = document.getElementById("message").value;
    
    if(name == "" || email == "" || message == "") {
        alert("Please fill all fields!");
        return false;
    }
    
    if(!email.includes("@")) {
        alert("Please enter valid email!");
        return false;
    }
    
    alert("Message sent! Thank you.");
    console.log("Form submitted: " + name + ", " + email);
    return true;
}

function clearForm() {
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("message").value = "";
    console.log("Form cleared");
}