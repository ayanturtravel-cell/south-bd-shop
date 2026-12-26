export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Only POST' });
  const { title, message } = req.body;
  const r = await fetch('https://onesignal.com/api/v1/notifications', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': 'Basic ' + process.env.ONESIGNAL_API_KEY },
    body: JSON.stringify({ app_id: "5bf1ff58-943f-4465-b44e-8442b952345e", included_segments: ["All"], headings: { en: title }, contents: { en: message }, url: "https://south-bd-shop.vercel.app/" })
  });
  const data = await r.json();
  return res.status(200).json(data);
}
