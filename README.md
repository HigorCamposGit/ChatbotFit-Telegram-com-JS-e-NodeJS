# Construindo um ChatbotFit no Telegram com JavaScript e NodeJS

[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)](https://git-scm.com/)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/)
[![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://web.telegram.org/)

Bot desenvolvido para o desafio da DIO **"Construindo um ChatbotFit no Telegram com JavaScript e NodeJS"**, integrando Telegram, Dialogflow (`pt-BR`) e busca de vídeos de treino no YouTube.

## Ajustes feitos no ambiente
- Compatibilidade de `SlowBuffer` configurada para rodar em versões mais recentes do Node.js.
- Ajuste na verificação do intent `Treino específico` no `index.js` e preservação de acentos em UTF-8.
- Configuração do `.gitignore` para impedir o envio de `configs/agent.json` e `configs/youtube.json` ao GitHub.

## 1. Pré-requisitos e ferramentas
- **Node.js:** [nodejs.org](https://nodejs.org/) (ou [nvm](https://github.com/nvm-sh/nvm) para gerenciar versões).
- **Editor / IDE:** [VS Code](https://code.visualstudio.com/).
- **Gerenciador de pacotes:** [npm](https://www.npmjs.com/) (instalado junto com o Node.js).

## 2. Criar o bot no Telegram
1. Acesse o [Telegram Web](https://web.telegram.org/) ou o aplicativo.
2. Busque por `@BotFather` e inicie a conversa.
3. Envie `/newbot`, siga as instruções e guarde o token gerado.

## 3. Bibliotecas utilizadas
- `node-telegram-bot-api` — comunicação com o Telegram.
- `dialogflow` — processamento de linguagem natural e intenções.
- `youtube-node` — busca de vídeos no YouTube.
- `uuid` — geração de identificadores.

## 4. Configurar o Dialogflow
1. Acesse o [Dialogflow](https://dialogflow.com/) e crie um agente vinculado a um projeto do Google Cloud.
2. Abra as configurações do agente (ícone de engrenagem) e acesse a conta de serviço no Google Cloud.
3. Gere uma chave JSON da conta de serviço e salve localmente em `configs/agent.json` (mantido fora do Git via `.gitignore`).
4. Crie a intenção `Treino específico`, adicione frases de exemplo com partes do corpo e configure a entidade `corpo` com seus sinônimos.

## 5. Gerar credenciais e rodar o projeto
1. Ative a YouTube Data API no [Google Cloud Console](https://console.developers.google.com/start/api?id=youtube) e salve a chave em `configs/youtube.json` no formato `{"key": "SUA_CHAVE_AQUI"}` (também ignorado no Git).
2. Clone o repositório e instale as dependências:
   git clone [https://github.com/carlosvictor/dio-live-coding-chatbot.git](https://github.com/carlosvictor/dio-live-coding-chatbot.git)
   cd dio-live-coding-chatbot
   npm install
   cd dio-live-coding-chatbot
   npm install
   ```
   
  ---

## 🤝 Conecte-se Comigo

<p align="center">
  <img src="https://github.com/HigorCamposGit.png" width="100px" style="border-radius: 50%;" alt="Foto de Higor de Campos" /><br />
  <b>Projeto atualizado por:</b> <a href="https://github.com/HigorCamposGit">Higor de Campos</a>
</p>

---
