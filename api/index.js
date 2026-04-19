const express = require('express');
const { Redis } = require('@upstash/redis');
const app = express();

app.use(express.json());

// A Vercel conecta as chaves do Upstash automaticamente ao projeto
const redis = Redis.fromEnv();

app.get('/api/agenda', async (req, res) => {
    try {
        const horarios = await redis.get('agenda_ianny');
        res.json(horarios || []);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

app.post('/api/agenda', async (req, res) => {
    try {
        const { data, hora } = req.body;
        const atuais = await redis.get('agenda_ianny') || [];
        const novo = { id: Date.now().toString(), data, hora, status: 'disponivel' };
        atuais.push(novo);
        atuais.sort((a, b) => (a.data + a.hora).localeCompare(b.data + b.hora));
        await redis.set('agenda_ianny', atuais);
        res.json({ success: true, slot: novo });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

app.delete('/api/agenda/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const atuais = await redis.get('agenda_ianny') || [];
        const filtrados = atuais.filter(h => h.id !== id);
        await redis.set('agenda_ianny', filtrados);
        res.json({ success: true });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

module.exports = app;