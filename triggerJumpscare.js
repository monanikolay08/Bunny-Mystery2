function triggerJumpscare() {
  const scare = document.getElementById("jumpscare");
  const sound = document.getElementById("screamSound");

  scare.style.visibility = "visible";
  document.body.classList.add("flash");
  sound.play();

  setTimeout(() => {
    scare.style.visibility = "hidden";
    document.body.classList.remove("flash");
  }, 1200);
}