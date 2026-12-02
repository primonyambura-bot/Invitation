
// PRIMO GRADUATION AUTHENTICATION SYSTEM

const invitationSection =
    document.getElementById("invitation-section");
    
// Get the form from HTML
const securityForm = document.getElementById("security-form");

// Get the result message
const resultMessage = document.getElementById("result-message");

// Get the password box
const passwordBox = document.getElementById("password-box");

// Function to clean and standardise answers
function cleanAnswer(answer) {
    return answer.trim().toLowerCase().replace(/\s+/g, " ");
}

// PASSWORD PAGE ELEMENTS

const passwordSection = document.getElementById("password-section");

const passwordForm = document.getElementById("password-form");

const secretPassword = document.getElementById("secret-password");

const passwordResult = document.getElementById("password-result");

// Check answers when the visitor submits the form
securityForm.addEventListener("submit", function(event) {

    // Stop the page from refreshing
    event.preventDefault();

    // Collect the visitor's answers
    const age = cleanAnswer(document.getElementById("age").value);

    const subject = cleanAnswer(document.getElementById("subject").value);

    const moment = cleanAnswer(document.getElementById("moment").value);

    const food = cleanAnswer(document.getElementById("food").value);

    const hobby = cleanAnswer(document.getElementById("hobby").value);

    // Check all five answers
    const correctAge = age === "23";

    const correctSubject = subject === "mathematics";

    const correctMoment = moment === "graduation";

    const correctFood = ["ugali", "chapati"].includes(food);

    const correctHobby = ["crochet", "crocheting"].includes(hobby);

    // Verify the visitor's identity
    if (
        correctAge &&
        correctSubject &&
        correctMoment &&
        correctFood &&
        correctHobby
    ) {

        // All answers are correct
        resultMessage.textContent = "ACCESS GRANTED. IDENTITY VERIFIED.";

        resultMessage.className = "access-success";

        // Reveal the password
        passwordBox.hidden = false;

        // Hide the question verification panel
securityForm.hidden = true;

// Hide the password display
passwordBox.hidden = true;

// Show the password-entry page
passwordSection.hidden = false;

// Scroll to the password page
passwordSection.scrollIntoView({
    behavior: "smooth",
    block: "start"
});

    } else {

        // One or more answers are incorrect
        resultMessage.textContent = "ACCESS DENIED. INCORRECT ANSWERS.";

        resultMessage.className = "access-denied";

        // Keep the password hidden
        passwordBox.hidden = true;
    }

});


// CHECK THE SECRET PASSWORD

passwordForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const enteredPassword = secretPassword.value.trim();

    const correctPassword = "PRIMO-2026-ACCESS";

    if (enteredPassword === correctPassword) {

        passwordResult.textContent = "PASSWORD ACCEPTED. ACCESS GRANTED.";

        passwordResult.style.color = "#39ff14";

        // Hide the password page
        passwordSection.hidden = true;

        // Reveal the graduation invitation
        invitationSection.hidden = false;

        invitationSection.classList.add("invitation-reveal");

        invitationSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    } else {

        passwordResult.textContent = "ACCESS DENIED. INVALID PASSWORD.";

        passwordResult.style.color = "red";

        secretPassword.value = "";

    }

});

if (enteredPassword === correctPassword) {
    passwordResult.textContent = "PASSWORD ACCEPTED. ACCESS GRANTED.";

    passwordSection.hidden = true;

    invitationSection.hidden = false;
    invitationSection.classList.add("invitation-reveal");

    invitationSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}
