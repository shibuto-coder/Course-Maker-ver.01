import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { place_id } = req.query;
  const apiKey = process.env.GOOGLE_MAPS_API_KEY || process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  if (!place_id || !apiKey) {
    res.status(400).json({ error: 'place_id and apiKey required' });
    return;
  }
  const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${place_id}&fields=geometry&key=${apiKey}`;
  const resp = await fetch(url);
  const data = await resp.json();
  res.status(200).json(data);
}
