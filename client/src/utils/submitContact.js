const WEB3FORMS_URL = 'https://api.web3forms.com/submit';
const RECIPIENT = 'navodya.abewickrama@gmail.com';

export async function submitContactForm({ name, email, message }) {
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

  if (!accessKey?.trim()) {
    window.location.href = `mailto:${RECIPIENT}?subject=${encodeURIComponent(
      `Portfolio message from ${name}`
    )}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;
    return {
      ok: true,
      viaMailto: true,
      message: 'Opening your email app to send the message…',
    };
  }

  const response = await fetch(WEB3FORMS_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: accessKey,
      name,
      email,
      message,
      subject: `Portfolio Message from ${name}`,
      from_name: 'Navodya Portfolio',
    }),
  });

  const data = await response.json();

  if (!data.success) {
    throw new Error(data.message || 'Failed to send message');
  }

  return {
    ok: true,
    viaMailto: false,
    message: 'Message sent successfully! I will get back to you soon.',
  };
}
