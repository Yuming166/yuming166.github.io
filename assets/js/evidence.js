const cost = document.querySelector("#cost");

function updateExample() {
  const amount = Number(cost.value);
  document.querySelector("#costs").textContent = amount;
  document.querySelector("#profit").textContent = 100 - amount;
  document.querySelector("#share").textContent = amount + "%";
  document.querySelector("#implication").textContent = amount === 60
    ? "The two statements match. Move the slider to change costs."
    : "An unchanged answer of 60% would now be off by " + Math.abs(amount - 60) + " percentage points.";
}

cost.addEventListener("input", updateExample);
updateExample();
