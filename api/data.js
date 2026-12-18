export default async function handler(req, res) {
  const key = process.env.TWELVE_DATA_KEY;
  const url =
    'https://api.twelvedata.com/time_series?symbol=EUR/USD&interval=15min&outputsize=500&apikey=' +
    key;
  try {
    const r = await fetch(url);
    const j = await r.json();
    if (j.status === 'error') {
      return res.status(400).json({ error: j.message });
    }
    const candles = j.values.reverse().map((v) => ({
      time: v.datetime,
      close: parseFloat(v.close),
    }));
    res.status(200).json({ candles });
  } catch (e) {
    res.status(500).json({ error: 'ডেটা আনতে সমস্যা হয়েছে' });
  }
      }
