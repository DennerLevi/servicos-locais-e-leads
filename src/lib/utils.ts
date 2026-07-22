export function getUtmParams(): Record<string, string> {
  if (typeof window === 'undefined') return {};

  const params = new URLSearchParams(window.location.search);
  const allowed = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
  const utm: Record<string, string> = {};

  for (const key of allowed) {
    const value = params.get(key);
    if (value) utm[key] = value;
  }

  return utm;
}

export function getCanonicalUrl(baseUrl: string, path: string): string {
  const cleanPath = path.replace(/\/$/, '') || '/';
  const cleanBase = baseUrl.replace(/\/$/, '');
  return `${cleanBase}${cleanPath}`;
}

export function formatPhone(phone: string): string {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 11) {
    return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2, 7)}-${cleaned.slice(7)}`;
  }
  if (cleaned.length === 10) {
    return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2, 6)}-${cleaned.slice(6)}`;
  }
  return phone;
}

export function generateWhatsAppLink(
  phone: string,
  message: string,
  serviceTitle?: string
): string {
  const text = serviceTitle
    ? `${message} — ${serviceTitle}`
    : message;
  return `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;
}