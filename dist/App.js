import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { CardPrevisao } from "./components/CardPrevisao.js";
const previsoes = [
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
export function App() {
    return (_jsxs("div", { className: "container py-5", children: [_jsxs("header", { className: "text-center mb-5", children: [_jsxs("h1", { className: "fw-bold", children: [_jsx("i", { className: "bi bi-cloud-lightning-rain text-primary me-2" }), "PluvIA"] }), _jsx("p", { className: "lead text-body-secondary mb-0", children: "Painel de previs\u00E3o de chuva \u2014 componente React da Tarefa 2" })] }), _jsx("div", { className: "row g-4", children: previsoes.map((previsao) => (_jsx("div", { className: "col-12 col-md-6 col-lg-4", children: _jsx(CardPrevisao, { ...previsao }) }, previsao.cidade))) })] }));
}
