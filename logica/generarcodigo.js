const btnGenerar = document.getElementById("btnGenerar");
const codigoBox = document.getElementById("codigoGenerado");
const btnCopiar = document.getElementById("btnCopiar");

function generarCodigo() {
  const letras = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const nums = "0123456789";

  function bloque(len, fuente) {
    return Array.from({ length: len }, () => fuente[Math.floor(Math.random() * fuente.length)]).join("");
  }

  return `${bloque(3, letras)}-${bloque(3, nums)}`;
}

btnGenerar.addEventListener("click", () => {
  codigoBox.textContent = generarCodigo();
});

btnCopiar.addEventListener("click", () => {
  navigator.clipboard.writeText(codigoBox.textContent);
  btnCopiar.textContent = "✔ Copiado";
  setTimeout(() => btnCopiar.textContent = "📋 Copiar", 1500);
});
