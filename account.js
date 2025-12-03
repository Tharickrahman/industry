let currentStep = 1;

function showStep(step) {
  document.querySelectorAll(".step-page").forEach(page => {
    page.classList.remove("active");
  });

  document.getElementById("step" + step)?.classList.add("active");

  if (step === 5) {
    document.getElementById("successPage").classList.add("active");
  }

  currentStep = step;

  updateProgress();
}

function nextStep() {
  if (currentStep < 4) {
    showStep(currentStep + 1);
  } else if (currentStep === 4) {
    showStep(5);
  }
}

function prevStep() {
  if (currentStep > 1) {
    showStep(currentStep - 1);
  }
}

/* ----- PROGRESS BAR ----- */
function updateProgress() {
  const fill = document.getElementById("progressFill");
  const stepCount = document.getElementById("stepCount");
  const stepPercent = document.getElementById("stepPercent");

  let percent = (currentStep / 4) * 100;
  if (currentStep === 5) percent = 100;

  fill.style.width = percent + "%";

  if (currentStep <= 4) {
    stepCount.textContent = `Step ${currentStep} of 4`;
    stepPercent.textContent = `${percent}% Complete`;
  } else {
    stepCount.textContent = `Completed`;
    stepPercent.textContent = `100% Finished`;
  }
}

/* Show first step on load */
showStep(1);
