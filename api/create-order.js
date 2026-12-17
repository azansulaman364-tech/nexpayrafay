export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const { amount, name, phone, email } = req.body;
    const token = process.env.SILKPAY_TOKEN;
    const orderNo = 'ORD-' + Date.now();

    const response = await fetch('https://api.silkpay.live/merchant/api/payin/create', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        merchantOrderNo: orderNo,
        amount: String(amount),
        currency: 'INR',
        payinName: name || 'Customer',
        payinPhone: phone || '9999999999',
        payinEmail: email || 'ms32967984646@gmail.com',
        notifyUrl: 'https://nexpayrafay.vercel.app/api/webhook',
        returnUrl: 'https://nexpayrafay.vercel.app/'
      })
    });

    const data = await response.json();
    return res.status(200).json({ orderNo, data });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
