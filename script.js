const form = document.querySelector("#work-form");
const result = document.querySelector("#result");
const forceInput = document.querySelector("#force");
const distanceInput = document.querySelector("#distance");
const angleInput = document.querySelector("#angle");

function formatNumber(value) {
  return new Intl.NumberFormat("en", {
    maximumFractionDigits: 3,
  }).format(value);
}

function calculateWork() {
  const force = Number(forceInput.value);
  const distance = Number(distanceInput.value);
  const angle = Number(angleInput.value);

  if (![force, distance, angle].every(Number.isFinite)) {
    result.innerHTML = `
      <span>Work</span>
      <strong>Check inputs</strong>
      <small>Enter valid numbers for force, distance, and angle.</small>
    `;
    return;
  }

  const radians = (angle * Math.PI) / 180;
  const work = force * distance * Math.cos(radians);

  result.innerHTML = `
    <span>Work</span>
    <strong>${formatNumber(work)} J</strong>
    <small>W = ${formatNumber(force)} N x ${formatNumber(distance)} m x cos(${formatNumber(angle)} deg)</small>
  `;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  calculateWork();
});

[forceInput, distanceInput, angleInput].forEach((input) => {
  input.addEventListener("input", calculateWork);
});

calculateWork();
