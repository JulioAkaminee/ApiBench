async function medirTempo(funcaoAsync) {
  const inicio = Date.now();
  await funcaoAsync();
  const fim = Date.now();

  return fim - inicio;
}

module.exports = medirTempo;
