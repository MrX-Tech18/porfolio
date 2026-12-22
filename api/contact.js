const ALLOWED_SERVICES = new Set([
  "General Administrative Support",
  "Email & Calendar Management",
  "Customer Support",
  "Social Media Assistance",
  "Business Support",
  "Custom Retainer",
]);

function isText(value, maxLength) {
  return typeof value === "string" && value.trim().length <= maxLength;
}

function getInput(req) {
  const contentType = req.headers["content-type"] || "";
  if (
    contentType.includes("application/x-www-form-urlencoded") &&
    (typeof req.body === "string" || Buffer.isBuffer(req.body))
  ) {
    return Object.fromEntries(new URLSearchParams(req.body.toString()));
  }

  return req.body;
}

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.RESEND_FROM_EMAIL?.trim();
  const to = process.env.CONTACT_TO_EMAIL?.trim();
  const missingConfig = [
    !apiKey && "RESEND_API_KEY",
    !from && "RESEND_FROM_EMAIL",
    !to && "CONTACT_TO_EMAIL",
  ].filter(Boolean);

  if (missingConfig.length) {
    console.error("Missing required environment variables:", missingConfig);
    return res.status(500).json({ error: "Contact form is not configured." });
  }

  const input = getInput(req);
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return res.status(400).json({ error: "Invalid form submission." });
  }

  const { name, email, role = "", service, message } = input;
  if (
    !isText(name, 150) ||
    !name.trim() ||
    !isText(email, 254) ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
    !isText(role, 200) ||
    typeof service !== "string" ||
    !ALLOWED_SERVICES.has(service) ||
    !isText(message, 5000) ||
    !message.trim()
  ) {
    return res.status(400).json({ error: "Please check your form details." });
  }

  try {
    const providerResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email.trim(),
        subject: "New Portfolio Inquiry",
        text: [
          `Name: ${name.trim()}`,
          `Email: ${email.trim()}`,
          `Business / Role: ${role.trim() || "Not provided"}`,
          `Service Needed: ${service}`,
          "",
          message.trim(),
        ].join("\n"),
      }),
    });
    let result;
    try {
      result = await providerResponse.json();
    } catch {
      console.error("Resend returned a non-JSON response:", {
        status: providerResponse.status,
        contentType: providerResponse.headers.get("content-type"),
      });
      return res.status(502).json({
        error: "The email service returned an unexpected response.",
      });
    }

    if (!providerResponse.ok) {
      console.error("Resend rejected an inquiry:", {
        status: providerResponse.status,
        message:
          typeof result?.message === "string"
            ? result.message
            : "No provider error message",
      });
      return res.status(502).json({
        error: "Unable to send your inquiry right now. Please try again later.",
      });
    }

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error("Resend request failed:", error);
    return res.status(502).json({
      error: "Unable to send your inquiry right now. Please try again later.",
    });
  }
};
