function checkBus(route) {

  const box = document.getElementById("statusBox");
  let message = "";
  let color = "";

  if (route === "21A") {
    message = "Arriving in 5 minutes";
    color = "#d1fae5";
  } 
  else if (route === "47B") {
    message = "Arriving in 10 minutes";
    color = "#fef3c7";
  } 
  else {
    message = "Delayed by 15 minutes";
    color = "#fee2e2";
  }

  box.innerHTML = message;
  box.style.background = color;

  const speech = new SpeechSynthesisUtterance(message);
  speech.lang = "en-IN";
  window.speechSynthesis.speak(speech);
}