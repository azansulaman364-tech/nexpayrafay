export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { amount, name, phone, email } = req.body || {};
    const token = process.env.SILKPAY_TOKEN || "gw_89fb09853df01bd33e658ba485a3dda874c2755aabbf9aebef0353a3d1889bb2";
    const orderNo = 'ORD-' + Date.now();

    const response = await fetch('https://api.silkpay.live/merchant/api/payin/create', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        merchantOrderNo: orderNo,
        amount: String(amount || '100'),
        currency: 'INR',
        payinName: name || 'Customer',
        payinPhone: phone || '9999999999',
        payinEmail: email || 'ms32967984646@gmail.com',
        notifyUrl: 'https://nexpayrafay-bnxp.vercel.app/api/webhook',
        returnUrl: 'https://nexpayrafay-bnxp.vercel.app/'
      })
    });

    const text = await response.text();
    let data;
    try { data = JSON.parse(text); } catch (e) { data = { raw: text }; }

    return res.status(200).json({ orderNo, status: response.status, data });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Server error' });
  }
}
