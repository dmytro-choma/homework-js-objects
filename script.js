// ============================
//     MINIMUM REQUIREMENTS
// ============================

// Auto

const auto = {
  manufacturer: "SEAT",
  model: "CUPRA",
  year: "2024",
  avgSpeed: "200",
  tankVolume: "60",
  fuelConsumption: "8",
  drivers: ["John", "Dick", "Mike"],

  showInfo() {
    const list = document.getElementById("auto-info");
    list.innerHTML = "";

    const autoEntries = Object.entries(this).filter(([key, value]) => typeof value !== "function");

    for (let i = 0; i < autoEntries.length; i++) {
      const [key, value] = autoEntries[i];

      const li = document.createElement("li");
      li.className = "flex justify-between border-b border-gray-200 dark:border-gray-700 pb-1";

      li.innerHTML = `
        <span class="font-medium capitalize">${key}</span>
        <span>${Array.isArray(value) ? value.join(", ") : value}</span>
      `;

      list.appendChild(li);
    }
  },

  addName(name) {
    if (!name || name.trim() === "") return showResult("Please enter a valid name", "error");
    this.drivers.push(name.trim());
    this.showInfo();
    showResult(`Driver "${name.trim()}" added successfully!`, "success");
  },

  isValidName(name) {
    if (!name || name.trim() === "") return showResult("Please enter a name to check", "error");
    let found = false;

    for (let i = 0; i < auto.drivers.length; i++) {
      if (name.trim() === auto.drivers[i]) {
        showResult(`That is a match! Driver's number is ${i + 1}`, "success");
        found = true;
        break;
      }
    }
    if (!found) {
      showResult("No matches found!", "error");
    }
  },

  calculateTrip(dist) {
    if (!dist || dist < 0) return showResult(`${dist} is invalid input`, "error");

    const t1 = dist / auto.avgSpeed;
    const stopT = Math.floor(t1 / 4);
    const finalT = t1 + stopT;

    const fuel = (dist / 100) * auto.fuelConsumption;

    showResult(`Distance of ${dist}km can be finished in ${finalT.toFixed(2)} hours with ${fuel.toFixed(2)} liters consumed`, "success");
  }
}

function showResult(message, type = "info") {
  const resultDiv = document.getElementById("result");
  resultDiv.textContent = message;
  resultDiv.classList.remove("hidden");

  if (type === "error") {
    resultDiv.className = "p-4 rounded-md bg-red-50 dark:bg-red-900 text-red-900 dark:text-red-100 border border-red-200 dark:border-red-700";
  } else if (type === "success") {
    resultDiv.className = "p-4 rounded-md bg-green-50 dark:bg-green-900 text-green-900 dark:text-green-100 border border-green-200 dark:border-green-700";
  } else {
    resultDiv.className = "p-4 rounded-md bg-blue-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 border border-blue-200 dark:border-gray-700";
  }
}

auto.showInfo();

const addDriverBtn = document.getElementById("add-driver");
const checkDriverBtn = document.getElementById("check-driver");
const calculateTripBtn = document.getElementById("calculate-trip");
const minInput = document.getElementById("min-input");

addDriverBtn.addEventListener("click", () => {
  const name = minInput.value;
  auto.addName(name);
  minInput.value = "";
});

checkDriverBtn.addEventListener("click", () => {
  const name = minInput.value;
  auto.isValidName(name);
  minInput.value = "";
});

calculateTripBtn.addEventListener("click", () => {
  const distance = parseFloat(minInput.value);
  auto.calculateTrip(distance);
  minInput.value = "";
});

// ============================
//     NORMA REQUIREMENTS
// ============================

// Time counter

const time = {
  seconds: new Date().getSeconds(),
  minutes: new Date().getMinutes(),
  hours: new Date().getHours(),

  showTime() {
    const clockDisplay = document.getElementById("clock-display");
    const timeResult = document.getElementById("time-result");

    if (clockDisplay) {
      const h = String(this.hours).padStart(2, '0');
      const m = String(this.minutes).padStart(2, '0');
      const s = String(this.seconds).padStart(2, '0');
      clockDisplay.textContent = `${h}:${m}:${s}`;
    }
  },

  normalizeTime() {
    if (this.seconds >= 60) {
      this.minutes += Math.floor(this.seconds / 60);
      this.seconds = this.seconds % 60;
    }
    if (this.minutes >= 60) {
      this.hours += Math.floor(this.minutes / 60);
      this.minutes = this.minutes % 60;
    }
    this.hours = this.hours % 24;
  },

  addSec(sec) {
    this.seconds += sec;
    this.normalizeTime();
    this.showTime();
    showTimeResult(`Added ${sec} seconds`, "success");
  },

  addMin(min) {
    this.minutes += min;
    this.normalizeTime();
    this.showTime();
    showTimeResult(`Added ${min} minutes`, "success");
  },

  addHours(h) {
    this.hours += h;
    this.normalizeTime();
    this.showTime();
    showTimeResult(`Added ${h} hours`, "success");
  },

  updateToCurrentTime() {
    const now = new Date();
    this.seconds = now.getSeconds();
    this.minutes = now.getMinutes();
    this.hours = now.getHours();
  }
}

let clockInterval = setInterval(() => {
  time.updateToCurrentTime();
  time.showTime();
}, 1000);

function stopClock() {
  if (clockInterval) {
    clearInterval(clockInterval);
    clockInterval = null;
  }
}

function showTimeResult(message, type = "info") {
  const resultDiv = document.getElementById("time-result");
  if (!resultDiv) return;

  resultDiv.textContent = message;
  resultDiv.classList.remove("hidden");

  if (type === "error") {
    resultDiv.className = "p-4 rounded-md bg-red-50 dark:bg-red-900 text-red-900 dark:text-red-100 border border-red-200 dark:border-red-700 text-center";
  } else if (type === "success") {
    resultDiv.className = "p-4 rounded-md bg-green-50 dark:bg-green-900 text-green-900 dark:text-green-100 border border-green-200 dark:border-green-700 text-center";
  } else {
    resultDiv.className = "p-4 rounded-md bg-blue-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 border border-blue-200 dark:border-gray-700 text-center";
  }
}

const addSecBtn = document.getElementById("add-sec");
const addMinBtn = document.getElementById("add-min");
const addHoursBtn = document.getElementById("add-hours");
const timeInput = document.getElementById("time-input");

if (addSecBtn) {
  addSecBtn.addEventListener("click", () => {
    stopClock();
    const value = parseInt(timeInput.value);
    if (!value || value < 0) return showTimeResult("Please enter a valid positive number", "error");
    time.addSec(value);
    timeInput.value = "";
  });
}

if (addMinBtn) {
  addMinBtn.addEventListener("click", () => {
    stopClock();
    const value = parseInt(timeInput.value);
    if (!value || value < 0) return showTimeResult("Please enter a valid positive number", "error");
    time.addMin(value);
    timeInput.value = "";
  });
}

if (addHoursBtn) {
  addHoursBtn.addEventListener("click", () => {
    stopClock();
    const value = parseInt(timeInput.value);
    if (!value || value < 0) return showTimeResult("Please enter a valid positive number", "error");
    time.addHours(value);
    timeInput.value = "";
  });
}

// ============================
//     MAXIMUM REQUIREMENTS
// ============================

const numeratorOne = document.getElementById("num1");
const denominatorOne = document.getElementById("denom1");
const numeratorTwo = document.getElementById("num2");
const denominatorTwo = document.getElementById("denom2");

const addFracBtn = document.getElementById("add-frac");
addFracBtn.addEventListener("click", addFractions);
const subtractFracBtn = document.getElementById("sub-frac");
subtractFracBtn.addEventListener("click", subtractFractions);
const multiplyFracBtn = document.getElementById("mul-frac");
multiplyFracBtn.addEventListener("click", multiplyFractions);
const divideFracBtn = document.getElementById("div-frac");
divideFracBtn.addEventListener("click", divideFractions);

const fractionOne = {
  numerator: Number(numeratorOne.value),
  denominator: Number(denominatorOne.value)
};

const fractionTwo = {
  numerator: Number(numeratorTwo.value),
  denominator: Number(denominatorTwo.value)
};

const fractionFinal = {
  numerator: 0,
  denominator: 1
};

function updateFractions() {
  fractionOne.numerator = Number(numeratorOne.value);
  fractionOne.denominator = Number(denominatorOne.value);
  fractionTwo.numerator = Number(numeratorTwo.value);
  fractionTwo.denominator = Number(denominatorTwo.value);
}

function showFractionResult() {
  const numeratorResult = document.getElementById("result-num");
  const denominatorResult = document.getElementById("result-denom");
  numeratorResult.textContent = fractionFinal.numerator;
  denominatorResult.textContent = fractionFinal.denominator;
}

function simplifyFraction(num, denom) {
  function gcd(a, b) {
    if (!b) return a;
    return gcd(b, a % b);
  }
  const divisor = gcd(num, denom);
  fractionFinal.numerator = num / divisor;
  fractionFinal.denominator = denom / divisor;
}

function addFractions() {
  updateFractions();
  simplifyFraction(
    (fractionOne.numerator * fractionTwo.denominator) + (fractionTwo.numerator * fractionOne.denominator),
    fractionOne.denominator * fractionTwo.denominator
  );
  showFractionResult();
}

function subtractFractions() {
  updateFractions();
  simplifyFraction(
    (fractionOne.numerator * fractionTwo.denominator) - (fractionTwo.numerator * fractionOne.denominator),
    fractionOne.denominator * fractionTwo.denominator
  );
  showFractionResult();
}

function multiplyFractions() {
  updateFractions();
  simplifyFraction(
    fractionOne.numerator * fractionTwo.numerator,
    fractionOne.denominator * fractionTwo.denominator
  );
  showFractionResult();
}

function divideFractions() {
  updateFractions();
  simplifyFraction(
    fractionOne.numerator * fractionTwo.denominator,
    fractionOne.denominator * fractionTwo.numerator
  );
  showFractionResult();
}



