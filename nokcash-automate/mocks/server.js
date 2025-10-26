import express from 'express';

const app = express();
app.use(express.json());

const state = {
  transactions: [], // { user, amount, status, ts }
  notifications: [] // { user, channel, message, ts }
};

function pushNotification(user, status, amount) {
  const message = status === 'SUCCESS'
    ? `ค่าชำระของฉัน สำเร็จ จำนวน ${amount}`
    : `ค่าชำระของฉัน ไม่สำเร็จ จำนวน ${amount}`;
  state.notifications.push({ user, channel: 'line', message, ts: Date.now() });
}

// simulate record from SUT side
app.post('/mock/topup', (req, res) => {
  const { user, amount, status } = req.body || {};
  if (!user || typeof amount !== 'number' || !['SUCCESS','FAILED'].includes(status)) {
    return res.status(400).json({ error: 'invalid payload' });
  }
  state.transactions.push({ user, amount, status, ts: Date.now() });
  pushNotification(user, status, amount);
  res.json({ ok: true });
});

app.get('/mock/transactions/latest', (req, res) => {
  const { user } = req.query;
  const list = state.transactions.filter(t => t.user === user).sort((a,b) => b.ts - a.ts);
  res.json(list[0] || null);
});

app.get('/mock/notifications/latest', (req, res) => {
  const { user, channel } = req.query;
  const list = state.notifications.filter(n => n.user === user && n.channel === channel).sort((a,b) => b.ts - a.ts);
  res.json(list[0] || null);
});

const port = process.env.MOCK_PORT || 4001;
const server = app.listen(port, () => {
  console.log(`[mock] listening on ${port}`);
});

// graceful shutdown
process.on('SIGTERM', () => server.close(() => process.exit(0)));
