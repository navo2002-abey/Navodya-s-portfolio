const WEB3FORMS_URL = 'https://api.web3forms.com/submit';

function getAccessKey() {
  return import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim() || '';
}

export function isWeb3FormsConfigured() {
  return Boolean(getAccessKey());
}

export async function submitContactForm({ name, email, message }) {
  const accessKey = getAccessKey();

  if (!accessKey) {
    throw new Error(
      'Form not connected yet. Add your Web3Forms Access Key to Vercel (Settings → Environment Variables → VITE_WEB3FORMS_ACCESS_KEY) and redeploy.'
    );
  }

  const response = await fetch(WEB3FORMS_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: accessKey,
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
      subject: `Portfolio Message from ${name.trim()}`,
      from_name: 'Navodya Portfolio',
      botcheck: '',
    }),
  });

  const data = await response.json();

  if (!data.success) {
    throw new Error(data.message || 'Failed to send message. Please try again.');
  }

  return {
    ok: true,
    message: 'Message sent successfully! I will get back to you soon.',
  };
}
