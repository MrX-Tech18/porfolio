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

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const accessKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();
  if (!accessKey) {
    console.error(
      "Missing required environment variable: WEB3FORMS_ACCESS_KEY",
    );
    return res.status(500).json({ error: "Contact form is not configured." });
  }

  const input = req.body;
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
    const providerResponse = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        access_key: accessKey,
        name: name.trim(),
        email: email.trim(),
        role: role.trim(),
        service,
        message: message.trim(),
        subject: "New Portfolio Inquiry",
        from_name: "VA Portfolio Website",
      }),
    });
    let result;
    try {
      result = await providerResponse.json();
    } catch {
      console.error("Web3Forms returned a non-JSON response:", {
        status: providerResponse.status,
        contentType: providerResponse.headers.get("content-type"),
      });
      return res.status(502).json({
        error: "The contact provider returned an unexpected response.",
      });
    }

    if (!providerResponse.ok || result?.success !== true) {
      console.error("Web3Forms rejected an inquiry:", {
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
    console.error("Web3Forms request failed:", error);
    return res.status(502).json({
      error: "Unable to send your inquiry right now. Please try again later.",
    });
  }
};
