export interface CardPrevisaoProps {
  cidade: string;
  probabilidade: number;
  volumeMm: number;
  atualizadoEm: string;
  riscoAlagamento?: boolean;
}

type Severidade = {
  rotulo: string;
  cor: string;
  icone: string;
};

function obterSeveridade(probabilidade: number): Severidade {
  if (probabilidade >= 70) {
    return { rotulo: "Chuva intensa", cor: "danger", icone: "bi-cloud-lightning-rain" };
  }
  if (probabilidade >= 40) {
    return { rotulo: "Chuva moderada", cor: "warning", icone: "bi-cloud-rain" };
  }
  return { rotulo: "Tempo estável", cor: "primary", icone: "bi-cloud-sun" };
}

export function CardPrevisao(props: CardPrevisaoProps): JSX.Element {
  const { cidade, probabilidade, volumeMm, atualizadoEm, riscoAlagamento = false } = props;
  const severidade = obterSeveridade(probabilidade);

  return (
    <div className="card h-100 shadow-sm">
      <div className={`card-header text-bg-${severidade.cor} d-flex align-items-center`}>
        <i className={`bi ${severidade.icone} fs-4 me-2`}></i>
        <span className="fw-bold">{cidade}</span>
      </div>

      <div className="card-body">
        <span className={`badge text-bg-${severidade.cor} mb-3`}>{severidade.rotulo}</span>

        <div className="row text-center mb-2">
          <div className="col">
            <div className="fs-3 fw-bold">{probabilidade}%</div>
            <small className="text-body-secondary">Probabilidade</small>
          </div>
          <div className="col border-start">
            <div className="fs-3 fw-bold">{volumeMm} mm</div>
            <small className="text-body-secondary">Volume previsto</small>
          </div>
        </div>

        {riscoAlagamento && (
          <div className="alert alert-danger d-flex align-items-center mt-3 mb-0" role="alert">
            <i className="bi bi-exclamation-triangle-fill me-2"></i>
            <span>Risco de alagamento — acione o plano de contingência.</span>
          </div>
        )}
      </div>

      <div className="card-footer text-body-secondary">
        <i className="bi bi-clock-history me-1"></i>Atualizado {atualizadoEm}
      </div>
    </div>
  );
}
