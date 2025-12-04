const API = window.location.origin;

const passwordField = document.getElementById("passwordField");
const nameField = document.getElementById("nameField");
const emailField = document.getElementById("emailField");
const birthField = document.getElementById("birthField");

const tokenizedSection = document.getElementById("tokenized-section");
const tokenizedValue = document.getElementById("tokenized-value");

const resultSection = document.getElementById("result-section");
const resultIcon = document.getElementById("result-icon");
const resultCategory = document.getElementById("result-category");
const resultMessage = document.getElementById("result-message");
const strengthBar = document.getElementById("strength-bar");


const barColors = {
  1: "very-weak",
  2: "weak",
  3: "normal",
  4: "strong",
  5: "very-strong",
};

passwordField.addEventListener("input", async () => {
  const password = passwordField.value;
  const email = emailField.value;
  const birthdate = birthField.value;
  const name = nameField.value;

  if (password.trim() === "") {
    tokenizedSection.classList.add("hidden");
    resultSection.classList.add("hidden");
    return;
  }

  try {
    const response = await fetch(`${API}/api/password/validate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password, name, email, birthdate })
    });

    const result = await response.json();

    tokenizedValue.textContent = result.tokens.join("");
    tokenizedSection.classList.remove("hidden");

    resultCategory.textContent = result.category;

    if (result.category === "Contiene datos personales") {
      resultMessage.textContent = "La contraseña contiene datos personales detectados.";
    } else {
      resultMessage.textContent = `Categoría detectada: ${result.category}`;
    }

    resultSection.classList.remove("hidden");

    const isValid = result.category !== "Incompleta" &&
                    result.category !== "Inválida" &&
                    result.category !== "Contiene datos personales";

    if (isValid) {
      resultIcon.innerHTML = `
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
        <polyline points="22 4 12 14.01 9 11.01"></polyline>
      `;
      resultIcon.classList.add("valid");
      resultIcon.classList.remove("invalid");
    } else {
      resultIcon.innerHTML = `
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="15" y1="9" x2="9" y2="15"></line>
        <line x1="9" y1="9" x2="15" y2="15"></line>
      `;
      resultIcon.classList.add("invalid");
      resultIcon.classList.remove("valid");
    }

    const strengthLevels = {
      "Muy Débil": 1,
      "Débil": 2,
      "Normal": 3,
      "Fuerte": 4,
      "Muy Fuerte": 5,
      "Contiene datos personales": 1,
      "Inválida": 0,
      "Incompleta": 0
    };

    const strength = strengthLevels[result.category] || 0;

    if (result.tokens.includes("P")) {
      const segments = strengthBar.querySelectorAll(".strength-segment");
      segments.forEach(seg => {
        seg.className = "strength-segment active-1"; 
      });
      return; 
    }


    const segments = strengthBar.querySelectorAll(".strength-segment");

    segments.forEach((seg, i) => {
      seg.className = "strength-segment";
      if (i < strength) {
        seg.classList.add(`active-${strength}`);
      }
    });

  } catch (err) {
    console.error("Error:", err);
  }
});
