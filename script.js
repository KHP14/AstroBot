
const startButton = document.getElementById("start-btn");
if (startButton) {
  startButton.addEventListener("click", () => {
    window.location.href = "sun.html";
  });
}




const currentPage = window.location.pathname.split("/").pop();

if (currentPage === "sun.html" || currentPage === "") {
  // Sun page
  document.getElementById("next").addEventListener("click", () => {
    window.location.href = "mercury.html";
  });
  document.getElementById("prev").addEventListener("click", () => {
    window.location.href = "neptune.html";
  });
}

else if (currentPage === "mercury.html" || currentPage === "") {
  // Mercury page
  document.getElementById("next").addEventListener("click", () => {
    window.location.href = "venus.html";
  });
  document.getElementById("prev").addEventListener("click", () => {
    window.location.href = "sun.html";
  });
}

else if (currentPage === "venus.html") {
  // Venus page
  document.getElementById("prev").addEventListener("click", () => {
    window.location.href = "mercury.html";
  });
  document.getElementById("next").addEventListener("click", () => {
    window.location.href = "earth.html";
  });
}

else if (currentPage === "earth.html") {
  // Earth page
  document.getElementById("prev").addEventListener("click", () => {
    window.location.href = "venus.html";
  });
  document.getElementById("next").addEventListener("click", () => {
    window.location.href = "mars.html";
  });
}
else if (currentPage === "mars.html") {
  // Mars page
  document.getElementById("prev").addEventListener("click", () => {
    window.location.href = "earth.html";
  });
  document.getElementById("next").addEventListener("click", () => {
    window.location.href = "jupiter.html";
  });
}
else if (currentPage === "jupiter.html") {
  // Jupiter page
  document.getElementById("prev").addEventListener("click", () => {
    window.location.href = "mars.html";
  });
  document.getElementById("next").addEventListener("click", () => {
    window.location.href = "saturn.html";
  });
}
else if (currentPage === "saturn.html") {
  // Saturn page
  document.getElementById("prev").addEventListener("click", () => {
    window.location.href = "jupiter.html";
  });
  document.getElementById("next").addEventListener("click", () => {
    window.location.href = "uranus.html";
  });
}
else if (currentPage === "uranus.html") {
  // Uranus page
  document.getElementById("prev").addEventListener("click", () => {
    window.location.href = "saturn.html";
  });
  document.getElementById("next").addEventListener("click", () => {
    window.location.href = "neptune.html";
  });
}
else if (currentPage === "neptune.html") {
  // Neptune page
  document.getElementById("prev").addEventListener("click", () => {
    window.location.href = "uranus.html";
  });
  document.getElementById("next").addEventListener("click", () => {
    window.location.href = "sun.html";
  });
}
