function saveStudent() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    // Validation
    if (name === "" || email === "") {
        alert("All fields are required!");
        return false;
    }

    if (!email.includes("@")) {
        alert("Enter valid email!");
        return false;
    }

    // Store data
    localStorage.setItem("studentName", name);
    localStorage.setItem("studentEmail", email);

    // Show message
    document.getElementById("message").innerText =
        "✅ Data Saved Successfully!";

    return false; // prevent reload
}
