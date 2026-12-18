
const przycisk = document.querySelector("#przycisk");
const tekst = document.querySelector("#ciekawostka");


if (przycisk && tekst) {
 
  przycisk.addEventListener("click", function () {
    tekst.textContent = "Wydry trzymają się za łapki podczas snu, żeby nie odpłynąć od siebie w przeciwnych kierunkach na wodzie.";
  });
}

