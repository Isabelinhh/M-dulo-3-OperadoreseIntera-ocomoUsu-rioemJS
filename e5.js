// Jornada pelas 12 Casas do Zodíaco
// Entrada
let nome = prompt("Digite o nome do cavaleiro:");
let cosmoInicial = +prompt("Digite o cosmo inicial:"); // operador unário +

let cosmoAtual = cosmoInicial;
let statusVida = "Vivo";

// Decisão
let sacrificarSentido = confirm("Deseja sacrificar um sentido para dobrar o cosmo?");
if (sacrificarSentido) {
  cosmoAtual *= 2;
}

// Batalha (exemplo com 3 ataques)
let dano1 = 200;
let dano2 = 300;
let dano3 = 150;

cosmoAtual -= dano1;
cosmoAtual -= dano2;
cosmoAtual -= dano3;

// Verificação de vida
if (cosmoAtual <= 0) {
  statusVida = "Morto";
}

// Validação
if (cosmoAtual >= 1000 && statusVida === "Vivo") {
  // Saída de sucesso
  alert(`Parabéns, ${nome}, você salvou Athena com ${cosmoAtual} de cosmo restante!`);
} else {
  // Saída de falha
  alert(`Que pena, ${nome}. Você falhou na missão. Cosmo restante: ${cosmoAtual}`);
}

// Criar uma página web completa (HTML, CSS, JS) tematizada com a jornada pelas 12 Casas do Zodíaco e hospedar no GitHub.
// Entrada: prompt para nome e Cosmo Inicial (converter para número com operador unário +).
// Decisão: confirm() para sacrificar sentido. Se sim, cosmo *= 2.
// Batalha: Subtrair dano nas casas usando -=
// Validação: Avaliar se cosmoAtual >= 1000 && statusVida === Vivo.
//  Saída: Exibir relatório Parabéns, [Nome], você salvou Athena com [X] de cosmo restante!