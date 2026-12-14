const promptText = document.querySelector("#prompt");
const historyText = document.querySelector("#history");
const yes = document.querySelector("#yes");
const no = document.querySelector("#no");
const reset = document.querySelector("#reset");
const opening = promptText.textContent;
let followUp = false;

function respond(affirmative) {
  if (!followUp && !affirmative) {
    followUp = true;
    historyText.textContent = "Waterproofing is optional.";
    promptText.textContent = "Would you like insulation?";
    yes.focus();
    return;
  }
  if (followUp) {
    historyText.textContent = "Two questions asked.";
    promptText.textContent = affirmative ? "Try an insulated jacket." : "Try a light windbreaker.";
  } else {
    historyText.textContent = "One question asked.";
    promptText.textContent = "Try a waterproof shell.";
  }
  yes.hidden = true;
  no.hidden = true;
  reset.hidden = false;
  reset.focus();
}

yes.addEventListener("click", () => respond(true));
no.addEventListener("click", () => respond(false));
reset.addEventListener("click", () => {
  followUp = false;
  historyText.textContent = "";
  promptText.textContent = opening;
  yes.hidden = false;
  no.hidden = false;
  reset.hidden = true;
  yes.focus();
});
