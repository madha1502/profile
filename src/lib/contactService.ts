import { PROFILE } from '../data/profile';

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactResult {
  ok: boolean;
  mode: 'formspree' | 'emailjs' | 'mailto';
  message: string;
  mailtoHref?: string;
}

export function getConfiguredContactProvider(): 'formspree' | 'emailjs' | 'mailto' {
  const formspreeEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim();
  if (formspreeEndpoint) return 'formspree';

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim();
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim();
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim();
  if (serviceId && templateId && publicKey) return 'emailjs';

  return 'mailto';
}

export async function submitContactMessage(payload: ContactPayload): Promise<ContactResult> {
  const formspreeEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim();

  if (formspreeEndpoint) {
    const response = await fetch(formspreeEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: payload.name,
        email: payload.email,
        subject: payload.subject,
        message: payload.message,
      }),
    });

    if (!response.ok) {
      throw new Error('Could not send your message via Formspree. Please try emailing directly.');
    }

    return {
      ok: true,
      mode: 'formspree',
      message: 'Message received. Thank you for reaching out — I will respond shortly.',
    };
  }

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim();
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim();
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim();

  if (serviceId && templateId && publicKey) {
    const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        service_id: serviceId,
        template_id: templateId,
        user_id: publicKey,
        template_params: {
          from_name: payload.name,
          from_email: payload.email,
          subject: payload.subject,
          message: payload.message,
          to_email: PROFILE.email,
        },
      }),
    });

    if (!response.ok) {
      throw new Error('Could not deliver via EmailJS. Please email directly instead.');
    }

    return {
      ok: true,
      mode: 'emailjs',
      message: 'Message sent successfully. Thank you for reaching out.',
    };
  }

  // Honest direct email composition fallback when no third-party form endpoint is configured
  const mailtoSubject = encodeURIComponent(`[Portfolio] ${payload.subject}`);
  const mailtoBody = encodeURIComponent(
    `Name: ${payload.name}\nEmail: ${payload.email}\n\n${payload.message}`
  );
  const mailtoHref = `mailto:${PROFILE.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

  return {
    ok: true,
    mode: 'mailto',
    mailtoHref,
    message:
      'Your message is ready to send via your email client. Configure VITE_FORMSPREE_ENDPOINT or EmailJS keys for direct web submission.',
  };
}
