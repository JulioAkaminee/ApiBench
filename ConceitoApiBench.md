# BenchAPI 

**BenchAPI** é uma aplicação focada em desenvolvedores para **benchmark e análise de performance de APIs REST**.  
O objetivo do projeto é medir, comparar e visualizar métricas de desempenho de APIs de forma simples e intuitiva.

> Este projeto foi criado com foco em **portfólio**, demonstrando conhecimentos em backend, frontend, concorrência, métricas e arquitetura de APIs.

---

## 🎯 Objetivo do Projeto

Desenvolvedores frequentemente precisam testar a performance de suas APIs, mas muitas ferramentas exigem configurações complexas via CLI ou scripts.

O **BenchAPI** resolve esse problema oferecendo:
- Execução de benchmarks via interface web
- Métricas claras e objetivas
- Visualização de dados em tempo real
- Comparação de resultados entre testes

---

## 🧠 O que o projeto faz

- Executa múltiplas requisições simultâneas para uma API
- Mede métricas de performance
- Retorna dados estruturados para análise
- Exibe resultados em um dashboard simples e visual

---

## 📊 Métricas analisadas

- ⏱ Tempo médio de resposta
- 📈 Tempo máximo de resposta
- ❌ Quantidade de erros
- 🔁 Total de requisições executadas

---

## 🧩 Arquitetura do Projeto

O projeto é dividido em **backend** e **frontend**, mantendo uma separação clara de responsabilidades.

### Backend
Responsável por:
- Receber as configurações do benchmark
- Executar requisições concorrentes
- Calcular métricas de performance
- Retornar os resultados em JSON

### Frontend
Responsável por:
- Coletar os parâmetros do teste
- Disparar a execução do benchmark
- Exibir métricas e gráficos de forma visual

---

## 🛠 Tecnologias Utilizadas

### Backend
- Node.js
- Express
- Axios

### Frontend
- React
- Biblioteca de gráficos (Chart.js ou Recharts)

---

## 🚧 Status do Projeto

🛠 **Em desenvolvimento**

Próximas melhorias planejadas:
- Comparação entre múltiplos testes
- Histórico de benchmarks
- Exportação de relatórios
- Score de performance da API

