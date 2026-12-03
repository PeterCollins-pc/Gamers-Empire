
function formatUgx(amount) {
  return "UGX " + Math.round(amount).toLocaleString("en-UG");
}

const geCalcBtn = document.getElementById("ge-calc-btn");
if (geCalcBtn) {
  geCalcBtn.addEventListener("click", function () {
    const hourlyRate = Number(document.getElementById("ge-station").value);
    const hours = Number(document.getElementById("ge-hours").value);
    const extraPads = Number(document.getElementById("ge-pads").value);
    const output = document.getElementById("ge-quote-output");

    if (Number.isNaN(hours) || hours < 0.5 || hours > 6) {
      output.textContent = "Please enter valid session hours between 0.5 and 6.";
      return;
    }

    if (!Number.isInteger(extraPads) || extraPads < 0 || extraPads > 3) {
      output.textContent = "Extra controllers must be a whole number from 0 to 3.";
      return;
    }

    let totalCost = hourlyRate * hours + extraPads * 1500 * hours;
    let discountSummary = "Standard hourly rate applied.";

    if (hours >= 3) {
      totalCost = totalCost * 0.9;
      discountSummary = "10% Marathon Bonus applied (3+ hours)!";
    }

    output.textContent =
      "Estimated Quote: " +
      formatUgx(totalCost) +
      " for " +
      hours +
      " hr(s) with " +
      extraPads +
      " extra controller(s). " +
      discountSummary;
  });
}

const geAdvisorBtn = document.getElementById("ge-advisor-btn");
if (geAdvisorBtn) {
  geAdvisorBtn.addEventListener("click", function () {
    const slot = document.getElementById("ge-slot").value;
    const players = Number(document.getElementById("ge-players").value);
    const output = document.getElementById("ge-advisor-output");

    if (!Number.isInteger(players) || players < 1 || players > 12) {
      output.textContent = "Please enter a squad size between 1 and 12 players.";
      return;
    }

    if (slot === "evening" && players >= 4) {
      output.textContent =
        "Peak Evening + Squad of " +
        players +
        ": High lounge traffic expected. Reserve booths on the Book / Contact page before coming.";
    } else if (slot === "evening" && players < 4) {
      output.textContent =
        "Peak Evening + Small Group (" +
        players +
        "): Short wait possible during rush hours; messaging ahead is recommended.";
    } else if (slot === "afternoon" && players >= 6) {
      output.textContent =
        "Afternoon + Large Squad (" +
        players +
        "): Let the desk know 30 minutes early so adjacent stations can be grouped for you.";
    } else {
      output.textContent =
        "Great walk-in window for " +
        players +
        " player(s). Stations are normally open with minimal wait.";
    }
  });
}
const form = document.querySelector('form[name="booking"]');
const message = document.getElementById("message");
if(form && message){
  form.addEventListener("submit" () =>{
    ().preventDefault();
  message.textContent = "Message sent successfully";});
}
  
