import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { input } = req.query;
  const apiKey = process.env.GOOGLE_MAPS_API_KEY || process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  if (!input || !apiKey) {
    res.status(400).json({ error: 'input and apiKey required' });
    return;
  }
  const url = `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${encodeURIComponent(input as string)}&language=ja&components=country:jp&key=${apiKey}`;
  const resp = await fetch(url);
  const data = await resp.json();
  res.status(200).json(data);
}
