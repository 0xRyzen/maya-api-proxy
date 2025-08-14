import express from 'express';
import fetch from 'node-fetch';
import dotenv from 'dotenv';
import cors from 'cors';

dotenv.config();

const app = express();
app.use(cors());

app.get('/products', async (req, res) => {
  const region = req.query.region || '';
  const country = req.query.country || '';

  const params = new URLSearchParams();
  if (region) params.append('region', region);
  if (country) params.append('country', country);

  const url = `https://api.maya.net/connectivity/v1/account/products?${params}`;
  const auth = Buffer.from(`${process.env.MAYA_API_KEY}:${process.env.MAYA_API_SECRET}`).toString('base64');

  try {
    const mayaRes = await fetch(url, {
      headers: { 'Authorization': `Basic ${auth}` }
    });
    const data = await mayaRes.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch from Maya API' });
  }
});

export default app; // Required by Vercel
