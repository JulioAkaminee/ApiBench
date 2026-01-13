const express = require("express");
const cors = require("cors");

const benchmarkController = require("./controllers/benchmarkController");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/benchmark", benchmarkController.executar);

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`BenchAPI Backend rodando na porta ${PORT}`);
});
