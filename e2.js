// Para que o cavaleiro Shiryu derrote o Máscara da Morte, duas condições precisam ser verdadeiras:
// ele precisa estar sem a armadura
// E seu cosmo precisa ser estritamente maior que o do inimigo.

let armadura = false;
let cosmoShiryu = 8000;
let cosmoInimigo = 7500;
let condicao = !armadura && cosmoShiryu > cosmoInimigo;
console.log(condicao);