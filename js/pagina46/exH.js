// Elaborar um programa que apresente os valores de conversão de graus Celsius em Fahrenheit, de
// 10 em 10 graus, iniciando a contagem em 10 graus Celsius e finalizando em 100 graus Celsius. O
// programa deve apresentar os valores das duas temperaturas. A fórmula de conversão
// F = 9c + 160 / 5
// sendo F a temperatura em Fahrenheit e C a temperatura em Celsius

let temperatura_celsius = 10;

while (temperatura_celsius <= 100) {
  let temperatura_fahrenheit = (9 * temperatura_celsius + 160) / 5;
  console.log(temperatura_celsius + "°C = " + temperatura_fahrenheit + "°F");
  temperatura_celsius = temperatura_celsius + 10;
}
