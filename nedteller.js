const displayElement = document.getElementById("nedteller");
const maalTid = new Date("2027-09-04T14:00:00+02:00").getTime();
let intervall;

function oppdaterNedteller() {
  const naa = new Date().getTime();
  const avstand = maalTid - naa;

  if (avstand <= 0) {
    displayElement.textContent = "Vi gifter oss!";
    if (intervall) clearInterval(intervall);
    return;
  }

  const dager = Math.floor(avstand / (1000 * 60 * 60 * 24));
  const timer = Math.floor((avstand % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutter = Math.floor((avstand % (1000 * 60 * 60)) / (1000 * 60));
  const sekunder = Math.floor((avstand % (1000 * 60)) / 1000);

  const format = (tall) => String(tall).padStart(2, "0");
  displayElement.textContent = `${dager}d ${format(timer)}t ${format(minutter)}m ${format(sekunder)}s`;
}

intervall = setInterval(oppdaterNedteller, 1000);
oppdaterNedteller();

console.log("Nedteller starter, element funnet:", document.getElementById("nedteller"));