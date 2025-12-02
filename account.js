// ===============================
// VARIABLES
// ===============================
let currentStep = 1;
const totalSteps = 4;

const stepPages = document.querySelectorAll(".step-page");
const stepIndicators = document.querySelectorAll(".step-item");
const stepLines = document.querySelectorAll(".step-line");

const progressFill = document.getElementById("progressFill");
const stepCount = document.getElementById("stepCount");
const stepPercent = document.getElementById("stepPercent");


// ===============================
// UPDATE UI
// ===============================
function updateUI() {
    stepPages.forEach(p => p.classList.remove("active"));
    document.getElementById(`step${currentStep}`).classList.add("active");

    stepCount.textContent = `Step ${currentStep} of ${totalSteps}`;
    stepPercent.textContent = `${Math.round((currentStep / totalSteps) * 100)}% Complete`;
    progressFill.style.width = `${(currentStep / totalSteps) * 100}%`;

    stepIndicators.forEach((circle, index) => {
        const num = index + 1;
        circle.classList.remove("active", "done");

        if (num < currentStep) circle.classList.add("done");
        else if (num === currentStep) circle.classList.add("active");
    });

    stepLines.forEach((line, index) => {
        if (index < currentStep - 1) line.classList.add("active");
        else line.classList.remove("active");
    });
}



// ===============================
// VALIDATIONS FOR EACH STEP
// ===============================

// STEP 1 validation
function validateStep1() {
    const selected = document.querySelector("input[name='accountType']:checked");
    if (!selected) {
        alert("Please select an account type.");
        return false;
    }
    return true;
}

// STEP 2 validation
function validateStep2() {
    const fields = ["firstName", "lastName", "email", "phone", "dateOfBirth", "ssn"];
    for (let id of fields) {
        if (document.getElementById(id).value.trim() === "") {
            alert("Please fill all personal details.");
            return false;
        }
    }
    return true;
}

// STEP 3 validation
function validateStep3() {
    const fields = ["address", "city", "state", "zipCode"];
    for (let id of fields) {
        if (document.getElementById(id).value.trim() === "") {
            alert("Please fill all address fields.");
            return false;
        }
    }
    return true;
}

// STEP 4 validation
function validateStep4() {
    const pass = document.getElementById("password").value.trim();
    const confirmPass = document.getElementById("confirmPassword").value.trim();

    if (pass.length < 8) {
        alert("Password must be at least 8 characters.");
        return false;
    }
    if (pass !== confirmPass) {
        alert("Passwords do not match.");
        return false;
    }
    if (!document.getElementById("agreeTerms").checked) {
        alert("You must agree to Terms of Service.");
        return false;
    }
    if (!document.getElementById("agreePrivacy").checked) {
        alert("You must agree to Privacy Policy.");
        return false;
    }

    return true;
}



// ===============================
// NEXT STEP (WITH VALIDATION)
// ===============================
function nextStep() {
    if (currentStep === 1 && !validateStep1()) return;
    if (currentStep === 2 && !validateStep2()) return;
    if (currentStep === 3 && !validateStep3()) return;
    if (currentStep === 4 && !validateStep4()) return;

    if (currentStep < totalSteps) {
        currentStep++;
        updateUI();
    }
}



// ===============================
// BACK STEP
// ===============================
function prevStep() {
    if (currentStep > 1) {
        currentStep--;
        updateUI();
    }
}



// ===============================
// PASSWORD TOGGLE
// ===============================
function togglePassword() {
    const passField = document.getElementById("password");
    const icon = document.querySelector(".toggle-pass i");

    if (passField.type === "password") {
        passField.type = "text";
        icon.setAttribute("data-lucide", "eye-off");
    } else {
        passField.type = "password";
        icon.setAttribute("data-lucide", "eye");
    }

    lucide.createIcons();
}



// ===============================
// FINAL SUBMIT (SHOW SUCCESS PAGE)
// ===============================
function submitForm() {
    if (!validateStep4()) return;

    document.getElementById("progressSection").style.display = "none";

    document.querySelector("#stepWrapper").innerHTML = "";
    document.querySelector("#stepWrapper").appendChild(
        document.getElementById("successPage")
    );

    document.getElementById("successPage").style.display = "block";

    lucide.createIcons();
}



// ===============================
// CARD SELECTION (STEP 1)
// ===============================
const cards = document.querySelectorAll(".account-card");

cards.forEach(card => {
    card.addEventListener("click", () => {
        cards.forEach(c => c.classList.remove("active"));
        card.classList.add("active");
        card.querySelector("input").checked = true;
    });
});



// ===============================
// INIT
// ===============================
lucide.createIcons();
updateUI();
