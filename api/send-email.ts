import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Метод не разрешен" });
  }

  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Все поля обязательны" });
  }

  try {
    await resend.emails.send({
      from: "Acme <onboarding@resend.dev>",
      to: [process.env.EMAIL_TO || "ont0sha@proton.me"],
      replyTo: email,
      subject: `🚀 Новая заявка от ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          <h2 style="color: #333;">Новая заявка!</h2>
          <div style="background: #f5f5f5; padding: 15px; border-radius: 5px;">
            <p><strong>👤 Имя:</strong> ${name}</p>
            <p><strong>📧 Email:</strong> ${email}</p>
            <p><strong>💬 Сообщение:</strong></p>
            <p>${message}</p>
          </div>
        </div>
      `,
    });

    res.status(200).json({ success: true, message: "Email отправлен!" });
  } catch (error) {
    console.error("Resend error:", error);
    res.status(500).json({ error: "Ошибка при отправке email" });
  }
}
