const highlightField = (element) => {
    element.style.backgroundColor = "#fff4b3";
};

const normalField = (element) => {
    element.style.backgroundColor = "white";
};

function submitMessage() {
    alert("Submit button clicked");
}

function resetMessage() {
    alert("Form has been reset");
}

function showMessage(message = "Welcome to Page Giggles!") {
    console.log(message);
}

function submissionCounter() {
    let count = 0;
    return function () {
        count++;
        return count;
    };
}

const countSubmissions = submissionCounter();

function formatUser(city, country) {
    return this.fname + " " + this.lname + " from " + city + ", " + country;
}

function checkRequiredFields(...fields) {
    return fields.every(field => field.trim() !== "");
}

function validateForm() {
    const fname = document.getElementById("fname").value.trim();
    const lname = document.getElementById("lname").value.trim();
    const email = document.getElementById("email").value.trim();
    const contact = document.getElementById("contact").value.trim();
    const book = document.getElementById("book").value.trim();
    const author = document.getElementById("author").value.trim();

    const fnamePattern = /^[A-Za-z]+$/;
    const lnamePattern = /^[A-Za-z]+$/;
    const emailPattern = /^[^ ]+@[^ ]+\.[a-zA-Z]{2,}$/;
    const contactPattern = /^[0-9]{10}$/;

    if (!checkRequiredFields(fname, lname, email, contact, book, author)) {
        alert("Please fill in all required fields.");
        return false;
    }

    if (!fnamePattern.test(fname)) {
        alert("First name should contain only letters.");
        return false;
    }

    if (!lnamePattern.test(lname)) {
        alert("Last name should contain only letters.");
        return false;
    }

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return false;
    }

    if (!contactPattern.test(contact)) {
        alert("Contact number should be exactly 10 digits.");
        return false;
    }

    const user = { fname: fname, lname: lname };
    console.log(formatUser.call(user, "Mumbai", "India"));
    console.log("Form submitted " + countSubmissions() + " time(s).");

    const requestData = {
        fname: fname,
        lname: lname,
        email: email,
        contact: contact,
        book: book,
        author: author
    };

    const jsonString = JSON.stringify(requestData, null, 2);
    console.log("🔹 JSON String:", jsonString);

    requestData.fname = "Updated_" + requestData.fname;
    console.log("🔹 Modified Object:", requestData);

    const parsedData = JSON.parse(jsonString);
    console.log("🔹 Parsed Name:", parsedData.fname);

    localStorage.setItem("bookRequest", jsonString);
    console.log("🔹 Saved to localStorage!");

    const output = document.getElementById("jsonOutput");
    if (output) {
        output.innerHTML = `<strong>✅ Saved JSON:</strong><br><pre>${jsonString}</pre>`;
    }

    alert("✅ Form submitted successfully!\nCheck console for JSON output.");

    document.getElementById("requestForm").reset();
    
    return false; 
}

window.onload = function () {
    showMessage();
};