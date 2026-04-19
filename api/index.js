const express = require('express');
const app = express();
app.use(express.json());

// Banco de Dados Simulado
let agendaData = {
    horariosDisponiveis: [
        { id: 1, data: "2026-04-20", hora: "09:00", status: "disponivel" },
        { id: 2, data: "2026-04-21", hora: "14:00", status: "disponivel" }
    ]
};

app.get('/api/agenda', (req, res) => {
    res.json(agendaData.horariosDisponiveis);
});

app.post('/api/agenda', (req, res) => {
    const novo = { id: Date.now(), data: req.body.data, hora: req.body.hora, status: 'disponivel' };
    agendaData.horariosDisponiveis.push(novo);
    res.json({ success: true, slot: novo });
});

app.delete('/api/agenda/:id', (req, res) => {
    const id = parseInt(req.params.id);
    agendaData.horariosDisponiveis = agendaData.horariosDisponiveis.filter(h => h.id !== id);
    res.json({ success: true });
});

module.exports = app;