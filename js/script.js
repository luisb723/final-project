/* === Gridiron Athletic Club - Main Script === */

const drills = [
  {
    title: "40-Yard Sprint Starts",
    category: "speed",
    duration: "20 mins",
    instructions: "Complete 6 explosive 40-yard sprints from a two-point stance. Walk back slowly for 90 seconds of recovery between reps."
  },
  {
    title: "Pro Agility 5-10-5 Shuttle",
    category: "agility",
    duration: "15 mins",
    instructions: "Start on the middle cone, sprint 5 yards right, touch the line, cut 10 yards left, and finish back through the middle cone. Perform 4 reps per side."
  },
  {
    title: "Heavy Sled Drive",
    category: "power",
    duration: "18 mins",
    instructions: "Load the prowler sled to moderate-heavy weight. Drive forward for 20 yards keeping a flat back and powerful knee drive. Rest 2 minutes; repeat 5 times."
  },
  {
    title: "Icky Shuffle Ladder",
    category: "agility",
    duration: "12 mins",
    instructions: "Move laterally through the agility ladder placing two feet inside each square and one foot outside. Keep your hips low and eyes up for 4 full passes."
  },
  {
    title: "Flying 20s",
    category: "speed",
    duration: "15 mins",
    instructions: "Use a 15-yard buildup zone to reach top speed, then sprint hard through the final 20 yards. Complete 5 reps with full recovery."
  },
  {
    title: "Sled Sprint Contrast",
    category: "power",
    duration: "20 mins",
    instructions: "Push a light sled for 15 yards, immediately drop off, and sprint 15 yards unresisted. Complete 4 sets."
  }
];

function isValidEmail(email) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  return emailPattern.test(email.trim());
}

function isValidPhone(phone) {
  const phonePattern = /^(\(\d{3}\)\s?|\d{3}[-.\s]?)\d{3}[-.\s]?\d{4}$/;
  return phonePattern.test(phone.trim());
}

function getPlanDetails(planValue) {
  switch (planValue) {
    case "basic":
      return "Basic Plan: $49/month — Turf & weight room access.";
    case "premium":
      return "Premium Plan: $89/month — All classes + monthly evaluation.";
    case "student":
      return "Student Plan: $35/month — Full turf access with valid ID.";
    case "family":
      return "Family Plan: $129/month — Up to 4 household members.";
    default:
      return "";
  }
}

function clearFormErrors(formElement) {
  const errorSpans = formElement.querySelectorAll(".field-error");
  for (let i = 0; i < errorSpans.length; i++) {
    errorSpans[i].textContent = "";
  }

  const invalidInputs = formElement.querySelectorAll(".invalid");
  for (let i = 0; i < invalidInputs.length; i++) {
    invalidInputs[i].classList.remove("invalid");
  }
}

const registrationForm = document.getElementById("registration-form");

if (registrationForm) {
  const membershipSelect = document.getElementById("membership-type");
  const pricePreview = document.getElementById("plan-price-preview");
  const errorSummary = document.getElementById("error-summary");
  const successMessage = document.getElementById("success-message");

  membershipSelect.addEventListener("change", function () {
    pricePreview.textContent = getPlanDetails(membershipSelect.value);
  });

  registrationForm.addEventListener("submit", function (event) {
    event.preventDefault();
    clearFormErrors(registrationForm);
    errorSummary.classList.add("hidden");
    successMessage.classList.add("hidden");

    const errors = [];

    const fullName = document.getElementById("full-name");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const age = document.getElementById("age");
    const startDate = document.getElementById("start-date");
    const goals = document.getElementById("fitness-goals");
    const terms = document.getElementById("terms");
    const workoutTimeSelected = document.querySelector('input[name="workoutTime"]:checked');

    if (fullName.value.trim().length < 2) {
      errors.push("Please enter your full name (at least 2 characters).");
      document.getElementById("full-name-error").textContent = "Full name is required.";
      fullName.classList.add("invalid");
    }

    if (email.value.trim() === "") {
      errors.push("Email address is required.");
      document.getElementById("email-error").textContent = "Please enter your email address.";
      email.classList.add("invalid");
    } else if (!isValidEmail(email.value)) {
      errors.push("Please enter a valid email address (e.g., name@domain.com).");
      document.getElementById("email-error").textContent = "Enter a valid email (e.g., name@domain.com).";
      email.classList.add("invalid");
    }

    if (phone.value.trim() === "") {
      errors.push("Phone number is required.");
      document.getElementById("phone-error").textContent = "Please enter your phone number.";
      phone.classList.add("invalid");
    } else if (!isValidPhone(phone.value)) {
      errors.push("Phone number must match 555-123-4567 or (555) 123-4567.");
      document.getElementById("phone-error").textContent = "Use format 555-123-4567 or (555) 123-4567.";
      phone.classList.add("invalid");
    }

    const ageRaw = age.value.trim();
    const ageNum = Number(ageRaw);
    if (ageRaw === "") {
      errors.push("Age is required.");
      document.getElementById("age-error").textContent = "Please enter your age.";
      age.classList.add("invalid");
    } else if (Number.isNaN(ageNum)) {
      errors.push("Age must be a valid number.");
      document.getElementById("age-error").textContent = "Age must be a number.";
      age.classList.add("invalid");
    } else if (ageNum < 16 || ageNum > 99) {
      errors.push("Age must be between 16 and 99.");
      document.getElementById("age-error").textContent = "Age must be between 16 and 99.";
      age.classList.add("invalid");
    }

    if (membershipSelect.value === "") {
      errors.push("Please select a membership type.");
      document.getElementById("membership-type-error").textContent = "Select a membership plan.";
      membershipSelect.classList.add("invalid");
    }

    if (startDate.value === "") {
      errors.push("Please choose a preferred start date.");
      document.getElementById("start-date-error").textContent = "Choose a start date.";
      startDate.classList.add("invalid");
    }

    if (!workoutTimeSelected) {
      errors.push("Please select a preferred workout time.");
      document.getElementById("workout-time-error").textContent = "Select morning, afternoon, or evening.";
    }

    if (goals.value.trim().length < 10) {
      errors.push("Fitness goals must be at least 10 characters.");
      document.getElementById("fitness-goals-error").textContent = "Enter at least 10 characters.";
      goals.classList.add("invalid");
    }

    if (!terms.checked) {
      errors.push("You must accept the terms and conditions.");
      document.getElementById("terms-error").textContent = "Please accept the terms & conditions.";
    }

    if (errors.length > 0) {
      let summaryHtml = "<strong>Please fix the following errors:</strong><ul>";
      for (let i = 0; i < errors.length; i++) {
        summaryHtml += "<li>" + errors[i] + "</li>";
      }
      summaryHtml += "</ul>";
      errorSummary.innerHTML = summaryHtml;
      errorSummary.classList.remove("hidden");
    } else {
      successMessage.textContent = "Welcome to Gridiron Athletic Club, " + fullName.value.trim() + "! Your " + membershipSelect.value + " membership registration is confirmed.";
      successMessage.classList.remove("hidden");
      registrationForm.reset();
      pricePreview.textContent = "";
    }
  });
}

const generateDrillBtn = document.getElementById("generate-drill-btn");

if (generateDrillBtn) {
  const categorySelect = document.getElementById("drill-category");
  const drillTitle = document.getElementById("drill-title");
  const drillMeta = document.getElementById("drill-meta");
  const drillInstructions = document.getElementById("drill-instructions");

  generateDrillBtn.addEventListener("click", function () {
    const selectedCategory = categorySelect.value;
    const matchingDrills = [];

    for (let i = 0; i < drills.length; i++) {
      if (selectedCategory === "all" || drills[i].category === selectedCategory) {
        matchingDrills.push(drills[i]);
      }
    }

    const randomIndex = Math.floor(Math.random() * matchingDrills.length);
    const chosenDrill = matchingDrills[randomIndex];

    drillTitle.textContent = chosenDrill.title;
    drillMeta.textContent = "Category: " + chosenDrill.category.toUpperCase() + " | Duration: " + chosenDrill.duration;
    drillInstructions.textContent = chosenDrill.instructions;
  });
}