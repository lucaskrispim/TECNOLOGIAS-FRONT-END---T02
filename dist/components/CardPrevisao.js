import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
function obterSeveridade(probabilidade) {
    if (probabilidade >= 70) {
        return { rotulo: "Chuva intensa", cor: "danger", icone: "bi-cloud-lightning-rain" };
    }
    if (probabilidade >= 40) {
        return { rotulo: "Chuva moderada", cor: "warning", icone: "bi-cloud-rain" };
    }
    return { rotulo: "Tempo estável", cor: "primary", icone: "bi-cloud-sun" };
}
export function CardPrevisao(props) {
    const { cidade, probabilidade, volumeMm, atualizadoEm, riscoAlagamento = false } = props;
    const severidade = obterSeveridade(probabilidade);
    return (_jsxs("div", { className: "card h-100 shadow-sm", children: [_jsxs("div", { className: `card-header text-bg-${severidade.cor} d-flex align-items-center`, children: [_jsx("i", { className: `bi ${severidade.icone} fs-4 me-2` }), _jsx("span", { className: "fw-bold", children: cidade })] }), _jsxs("div", { className: "card-body", children: [_jsx("span", { className: `badge text-bg-${severidade.cor} mb-3`, children: severidade.rotulo }), _jsxs("div", { className: "row text-center mb-2", children: [_jsxs("div", { className: "col", children: [_jsxs("div", { className: "fs-3 fw-bold", children: [probabilidade, "%"] }), _jsx("small", { className: "text-body-secondary", children: "Probabilidade" })] }), _jsxs("div", { className: "col border-start", children: [_jsxs("div", { className: "fs-3 fw-bold", children: [volumeMm, " mm"] }), _jsx("small", { className: "text-body-secondary", children: "Volume previsto" })] })] }), riscoAlagamento && (_jsxs("div", { className: "alert alert-danger d-flex align-items-center mt-3 mb-0", role: "alert", children: [_jsx("i", { className: "bi bi-exclamation-triangle-fill me-2" }), _jsx("span", { children: "Risco de alagamento \u2014 acione o plano de conting\u00EAncia." })] }))] }), _jsxs("div", { className: "card-footer text-body-secondary", children: [_jsx("i", { className: "bi bi-clock-history me-1" }), "Atualizado ", atualizadoEm] })] }));
}
