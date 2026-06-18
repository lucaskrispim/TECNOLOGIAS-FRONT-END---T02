# PluvIA — Componente React (Tarefa 2)

Componente funcional em **React + TypeScript + Bootstrap 5**, desenvolvido como **Tarefa 2**
da disciplina de Tecnologias Front-End, aplicado ao projeto de TCC **PluvIA** (sistema de
alertas de chuva com Machine Learning).

## 🧩 O componente: `CardPrevisao`

Um **card de previsão de chuva** que exibe, para uma cidade, a probabilidade de chuva, o
volume previsto e a data de atualização — um dos elementos centrais do painel do PluvIA.

Conceitos da atividade aplicados:

- **React com TypeScript** e **JSX** para estruturar o conteúdo.
- **Props** para tornar o componente reutilizável (o mesmo card é montado três vezes em
  [`App.tsx`](src/App.tsx) com dados diferentes via `map`).
- **Interface TypeScript** (`CardPrevisaoProps`) para tipar as props corretamente.
- **Classes do Bootstrap** para layout e estilo (`card`, `row`, `col`, `badge`, `alert`,
  `text-bg-*`, `container`, etc.).
- **Renderização condicional** relevante:
  - a cor/ícone/rótulo do card mudam conforme a **severidade** calculada da probabilidade;
  - o aviso de **risco de alagamento** só é renderizado quando a prop `riscoAlagamento` é `true`.

## 📂 Estrutura de arquivos

```
├── index.html                       # Página (Bootstrap + React via CDN, importmap)
├── src/
│   ├── main.tsx                     # Ponto de entrada (createRoot → <App />)
│   ├── App.tsx                      # Componente App: exibe os cards
│   └── components/
│       └── CardPrevisao.tsx         # Componente desenvolvido (props + JSX + Bootstrap)
├── dist/                            # JavaScript compilado pelo tsc
├── tsconfig.json                    # Configuração do compilador (strict mode, jsx)
└── package.json
```

> Seguindo a mesma filosofia da Tarefa 1, **não há bundler**: o TypeScript é compilado com
> `tsc` e o React é carregado via CDN (ESM) usando um `importmap` no `index.html`.

## 🚀 Como executar

```bash
# usa Node 20 (ver .nvmrc)
nvm use

# instalar dependências (compilador TypeScript + tipos do React)
npm install

# compilar o TSX (gera dist/)
npm run build

# servir a página (necessário um servidor por causa dos ES modules)
npx serve .
```

## 👤 Autor

**Lucas Wilman da Silva Crispim**
Pós-Graduação em Desenvolvimento Web e Mobile
📧 lucaskrispim@hotmail.com
