# Chat Simulator

Chat em tempo real feito com React, Node.js, TypeScript e Socket.IO.

## Preview

### Tela inicial

![Tela inicial do Chat Simulator](docs/screenshots/home.png)

### Chat em tempo real

![Chat em tempo real com mensagens](docs/screenshots/chat.png)

## Funcionalidades

- Entrada com nome de usuário
- Envio e recebimento de mensagens em tempo real
- Histórico das últimas 100 mensagens para quem entra depois
- Feedback quando não é possível conectar ao servidor
- Interface responsiva, limpa e minimalista

## Tecnologias

- React
- TypeScript
- Vite
- Node.js
- Express
- Socket.IO

## Como Rodar

Instale as dependências do backend:

```bash
cd server
npm install
```

Instale as dependências do frontend:

```bash
cd front
npm install
```

Crie o arquivo de ambiente do frontend:

```bash
copy .env.example .env
```

Inicie o backend:

```bash
cd server
npm run dev
```

Inicie o frontend em outro terminal:

```bash
cd front
npm run dev
```

Acesse:

```text
http://localhost:5173
```

## Scripts

Backend:

```bash
npm run dev
npm run build
npm start
```

Frontend:

```bash
npm run dev
npm run build
npm run lint
```

## Observação

O histórico de mensagens fica em memória. Ao reiniciar o backend, as mensagens são apagadas.
