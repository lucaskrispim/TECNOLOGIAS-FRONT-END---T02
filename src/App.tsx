import { CardPrevisao, CardPrevisaoProps } from "./components/CardPrevisao.js";

const previsoes: CardPrevisaoProps[] = [
  {
    cidade: "Manaus — AM",
    probabilidade: 85,
    volumeMm: 42,
    atualizadoEm: "há 5 min",
    riscoAlagamento: true,
  },
  {
    cidade: "Belém — PA",
    probabilidade: 55,
    volumeMm: 18,
    atualizadoEm: "há 12 min",
  },
  {
    cidade: "Boa Vista — RR",
    probabilidade: 20,
    volumeMm: 3,
    atualizadoEm: "há 8 min",
  },
];

export function App(): JSX.Element {
  return (
    <div className="container py-5">
      <header className="text-center mb-5">
        <h1 className="fw-bold">
          <i className="bi bi-cloud-lightning-rain text-primary me-2"></i>PluvIA
        </h1>
        <p className="lead text-body-secondary mb-0">
          Painel de previsão de chuva — componente React da Tarefa 2
        </p>
      </header>

      <div className="row g-4">
        {previsoes.map((previsao) => (
          <div className="col-12 col-md-6 col-lg-4" key={previsao.cidade}>
            <CardPrevisao {...previsao} />
          </div>
        ))}
      </div>
    </div>
  );
}
