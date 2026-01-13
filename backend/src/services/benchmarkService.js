const axios = require("axios");
const medirTempo = require("../utils/medirTempo");

async function executarBenchmark(url, totalRequisicoes) {
  const tempos = [];
  let erros = 0;

  const requisicoes = Array.from({ length: totalRequisicoes }).map(
    async () => {
      try {
        const tempo = await medirTempo(() => axios.get(url));
        tempos.push(tempo);
      } catch (error) {
        erros++;
      }
    }
  );

  await Promise.all(requisicoes);

  const tempoMedio =
    tempos.reduce((acc, t) => acc + t, 0) / tempos.length || 0;

  const tempoMaximo = tempos.length ? Math.max(...tempos) : 0;

  return {
    totalRequisicoes,
    requisicoesComSucesso: tempos.length,
    erros,
    tempoMedio: Number(tempoMedio.toFixed(2)),
    tempoMaximo,
  };
}

module.exports = executarBenchmark;
