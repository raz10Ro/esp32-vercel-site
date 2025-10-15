// api/data.js
let lastData = { value: null, time: null };

export default async function handler(req, res) {
  const key = req.headers['x-api-key'];

  if (req.method === 'POST') {
    if (key !== 'TOKENUL_TAU_SECRET')
      return res.status(401).json({ ok: false, error: 'Unauthorized' });
    try {
      const body = req.body;
      lastData = { value: body, time: new Date().toISOString() };
      return res.status(200).json({ ok: true, received: lastData });
    } catch (e) {
      return res.status(400).json({ ok: false, error: e.message });
    }
  }

  if (req.method === 'GET') {
    return res.status(200).json({ ok: true, lastData });
  }

  return res.status(405).json({ ok: false, error: 'Method not allowed' });
}
