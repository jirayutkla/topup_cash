const BASE = process.env.MOCK_BASE || 'http://localhost:4001';

export async function recordTopup(payload: { user: string; amount: number; status: 'SUCCESS'|'FAILED' }) {
  const res = await fetch(`${BASE}/mock/topup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error('Failed to record topup');
  return res.json();
}

export async function getLatestTransaction(query: { user: string }) {
  const res = await fetch(`${BASE}/mock/transactions/latest?user=${encodeURIComponent(query.user)}`);
  if (!res.ok) throw new Error('Failed to get latest transaction');
  return res.json();
}

export async function getLatestNotification(query: { user: string; channel: 'line' }) {
  const res = await fetch(`${BASE}/mock/notifications/latest?user=${encodeURIComponent(query.user)}&channel=${query.channel}`);
  if (!res.ok) throw new Error('Failed to get latest notification');
  return res.json();
}
