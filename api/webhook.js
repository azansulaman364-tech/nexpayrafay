export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  console.log('SilkPay Webhook:', req.body);
  return res.status(200).json({ received: true });
}
