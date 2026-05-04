export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({ error: "Method not allowed" });
    }

    const { phone, amount, email } = req.body;

    try {
        const response = await fetch("https://api.paystack.co/charge", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${process.env.PAYSTACK_SECRET}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: "customer@email.com",
                amount: amount * 100,
                mobile_money: {
                    phone: phone,
                    provider: "mpesa"
                }
            })
        });

        const data = await response.json();

        res.status(200).json({
            status: true,
            data
        });

    } catch (error) {
        res.status(500).json({
            status: false,
            error: error.message
        });
    }
}