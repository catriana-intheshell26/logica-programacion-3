function factorial(n) {
  if (n === 0 || n === 1) return 1;
  let resultado = 1;
  for (let i = 2; i <= n; i++) {
    resultado *= i;
  }
  return resultado;
}
function calcular() {
  const input = document.getElementById("num").value;
  const numero = Number(input);

  if (!Number.isNaN(numero) && Number.isInteger(numero) && numero >= 0) {
    const resultadoFact = factorial(numero);
    document.getElementById("resultado").textContent =
      `El factorial de ${numero} es: ${resultadoFact}`;
  } else {
    document.getElementById("resultado").textContent =
      "Ingresa un número entero válido.";
  }
}