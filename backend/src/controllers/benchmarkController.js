const executarBenchmark = require("../services/benchmarkService");

async function executar(req, res) {
  const { url, totalRequisicoes } = req.body;

  if (!url || !totalRequisicoes) {
    return res.status(400).json({
      erro: "URL e totalRequisicoes são obrigatórios",
    });
  }

  try {
    const resultado = await executarBenchmark(url, totalRequisicoes);
    res.json(resultado);
  } catch (error) {
    res.status(500).json({
      erro: "Erro ao executar benchmark",
      detalhes: error.message,
    });
  }
}

module.exports = { executar };
