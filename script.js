const passwordBox = document.getElementById('passwordBox');
const lengthSlider = document.getElementById('lengthRange');
const rangeValue = document.getElementById('rangeValue');
const generateBtn = document.getElementById('generateBtn');
const copyBtn = document.getElementById('copyBtn');
const downloadBtn = document.getElementById('downloadBtn');
const toggleBtn = document.getElementById('toggleBtn');

const lower = "abcdefghijklmnopqrstuvwxyz";
const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const nums = "0123456789";
const special = "!@#$%^&*()_+=-{}[]:;";

function generatePassword() {
  let chars = "";
  const sets = [];

  if (document.getElementById("lowercase").checked) {
    chars += lower;
    sets.push(lower);
  }
  if (document.getElementById("uppercase").checked) {
    chars += upper;
    sets.push(upper);
  }
  if (document.getElementById("numbers").checked) {
    chars += nums;
    sets.push(nums);
  }
  if (document.getElementById("symbols").checked) {
    chars += special;
    sets.push(special);
  }

  const length = parseInt(lengthSlider.value);
  if (sets.length === 0 || length < sets.length) {
    passwordBox.value = "";
    updateStrength("");
    return;
  }

  let password = "";

  // Ensure at least one character from each selected set
  sets.forEach(set => {
    password += set[Math.floor(Math.random() * set.length)];
  });

  // Fill the rest by random picks from combined chars
  for (let i = password.length; i < length; i++) {
    password += chars[Math.floor(Math.random() * chars.length)];
  }

  // Shuffle password characters
  password = password.split('').sort(() => 0.5 - Math.random()).join('');

  passwordBox.value = password;
  updateStrength(password);
}

function updateStrength(pwd) {
  const bar = document.getElementById("strengthBar");
  const label = document.getElementById("strengthText");

  let score = 0;
  if (pwd.length >= 8) score++;
  if (/[a-z]/.test(pwd)) score++;
  if (/[A-Z]/.test(pwd)) score++;
  if (/[0-9]/.test(pwd)) score++;
  if (/[^A-Za-z0-9]/.test(pwd)) score++;

  const colors = ["#f44336", "#e53935", "#ffb300", "#8bc34a", "#4caf50"];
  const levels = ["Very Weak", "Weak", "Okay", "Strong", "Very Strong"];

  bar.style.backgroundColor = colors[score - 1] || "#333";
  label.textContent = levels[score - 1] || "-";
}

function copyPassword() {
  const pwd = passwordBox.value;
  if (!pwd) return;
  navigator.clipboard.writeText(pwd).then(() => {
    copyBtn.textContent = "Copied!";
    setTimeout(() => (copyBtn.textContent = "Copy"), 1000);
  });
}

function toggleVisibility() {
  if (passwordBox.type === "text") {
    passwordBox.type = "password";
  } else {
    passwordBox.type = "text";
  }
}

function downloadPassword() {
  const pwd = passwordBox.value;
  if (!pwd) return;
  const blob = new Blob([pwd], { type: "text/plain" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "password.txt";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

// Event listeners
generateBtn.addEventListener("click", generatePassword);
lengthSlider.addEventListener("input", () => {
  rangeValue.textContent = lengthSlider.value;
  generatePassword();
});
copyBtn.addEventListener("click", copyPassword);
toggleBtn.addEventListener("click", toggleVisibility);
downloadBtn.addEventListener("click", downloadPassword);

// Generate on page load
generatePassword();
