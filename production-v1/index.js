const mich = document.getElementById("info-michi");
const fio = document.getElementById("info-fio");
const cris = document.getElementById("info-cris");

const btnMichi = document.getElementById("btn-michi");
const btnFio = document.getElementById("btn-fio");
const btnCris = document.getElementById("btn-cris");

const showText = (text, btn) => {
  text.hidden = !text.hidden;
  if (text.hidden) {
    btn.textContent = "About me";
  } else {
    btn.textContent = "Close";
  }
};

btnMichi.addEventListener("click", () => showText(mich, btnMichi));
btnFio.addEventListener("click", () => showText(fio, btnFio));
btnCris.addEventListener("click", () => showText(cris, btnCris));
