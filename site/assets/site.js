(() => {
  // The address is intentionally assembled only when requested so it is not
  // rendered as plain text for routine email harvesting.
  const local = String.fromCharCode(
    121, 111, 110, 103, 107, 97, 110, 103, 46, 121, 97, 110, 103
  );
  const domain = String.fromCharCode(
    105, 99, 108, 111, 117, 100, 46, 99, 111, 109
  );

  const supportAddress = () => `${local}@${domain}`;

  const form = document.querySelector("[data-support-form]");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const topic = String(data.get("topic") || "Support");
    const platform = String(data.get("platform") || "Not specified");
    const version = String(data.get("version") || "Not specified");
    const message = String(data.get("message") || "").trim();

    const body = [
      `Topic: ${topic}`,
      `Platform: ${platform}`,
      `Asklet / system version: ${version}`,
      "",
      message,
      "",
      "Privacy reminder: Do not include your API Key or unrelated personal information."
    ].join("\n");

    const subject = `Asklet support - ${topic}`;
    const mailto =
      "mailto:" +
      supportAddress() +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
  });
})();
