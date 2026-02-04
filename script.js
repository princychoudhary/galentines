document.addEventListener("DOMContentLoaded" , function(){

    const yesButton = document.getElementById("yesBtn");
    yesButton.addEventListener("click" , function(){
        window.location.href = "yes.html";
    });
});

if (document.body.classList.contains("yes-page")) {

  function partyPopper() {
    confetti({
      particleCount: 150,
      spread: 90,
      origin: { y: 0.6 }
    });
  }

  setInterval(() => {
    partyPopper();
  }, 1200);

  setInterval(() => {
    confetti({
      particleCount: 40,
      spread: 60,
      shapes: ['circle'],
      colors: ['#ff4d6d', '#ff85a1', '#ffb3c6'],
      origin: {
        x: Math.random(),
        y: Math.random() - 0.2
      }
    });
  }, 800);
}