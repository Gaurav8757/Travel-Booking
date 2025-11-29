const pages = [
  "searchFlight",
  "fareList",
  "fareRules",
  "fareQuote",
  "passenger",
  "booking",
  "ticket",
];

function goTo(pageId) {
  pages.forEach((id) => document.getElementById(id).classList.add("d-none"));
  document.getElementById(pageId).classList.remove("d-none");

  updateStepper(pageId);
}

function updateStepper(pageId) {
  const index = pages.indexOf(pageId) + 1;

  const steps = document.querySelectorAll(".stepper .step");
  const circles = document.querySelectorAll(".stepper .circle");

  circles.forEach((circle, i) => {
    circle.classList.remove("active", "completed");
    steps[i].classList.remove("active", "completed", "before-active");
  });

  circles.forEach((circle, i) => {
    if (i < index - 1) {
      circle.classList.add("completed");
      steps[i].classList.add("completed");
    } else if (i === index - 1) {
      circle.classList.add("active");
      steps[i].classList.add("active");
      if (i > 0) {
        steps[i].classList.add("before-active");
      }
    }
  });
}

function resetStepper() {
  const circles = document.querySelectorAll(".stepper .circle");
  const steps = document.querySelectorAll(".stepper .step");

  circles.forEach((circle, i) => {
    circle.classList.remove("active", "completed");
    steps[i].classList.remove("active", "completed");
  });

  circles[0].classList.add("active");
  steps[0].classList.add("active");
}

let flights = [
  {
    airline: "IndiGo",
    no: "6E-123",
    price: 5999,
    time: "10:30 → 12:45",
    stops: "Non-stop",
  },
  {
    airline: "Air India",
    no: "AI-456",
    price: 6899,
    time: "14:00 → 16:30",
    stops: "1 Stop",
  },
];
function showSearchSummary(from, to, date, travellers) {
  document.getElementById("summaryFrom").innerText = from;
  document.getElementById("summaryTo").innerText = to;
  document.getElementById("summaryDate").innerText = date;
  document.getElementById("summaryTravellers").innerText = travellers;
}
showSearchSummary("Delhi (DEL)", "Mumbai (BOM)", "25 Nov 2025", "1 Adult");
