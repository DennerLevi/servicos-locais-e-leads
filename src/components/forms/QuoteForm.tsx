import { useState, type FormEvent } from 'react';
import { siteConfig } from '../../config/site';

interface FormData {
  name: string;
  contact: string;
  service: string;
  region: string;
  message: string;
  consent: boolean;
}

const initialForm: FormData = {
  name: '',
  contact: '',
  service: '',
  region: '',
  message: '',
  consent: false,
};

type FormStatus = 'idle' | 'invalid' | 'sending' | 'success' | 'error';

export default function QuoteForm() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});

  const isDemo = siteConfig.mode === 'demo';
  const endpoint = siteConfig.integrations.formEndpoint;

  function validate(): boolean {
    const newErrors: Partial<Record<keyof FormData, string>> = {};

    if (!form.name.trim()) newErrors.name = 'Informe seu nome.';
    if (!form.contact.trim()) newErrors.contact = 'Informe telefone ou e-mail.';
    if (!form.service) newErrors.service = 'Selecione um serviço.';
    if (!form.consent) newErrors.consent = 'Você precisa aceitar o aviso de privacidade.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus('invalid');

    if (!validate()) return;

    if (isDemo || !endpoint) {
      // Demo mode: simulate success
      setStatus('success');
      setTimeout(() => setStatus('idle'), 4000);
      return;
    }

    setStatus('sending');

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          utm_source: new URLSearchParams(window.location.search).get('utm_source') || '',
          utm_medium: new URLSearchParams(window.location.search).get('utm_medium') || '',
          utm_campaign: new URLSearchParams(window.location.search).get('utm_campaign') || '',
        }),
      });

      if (!response.ok) throw new Error('Erro ao enviar');

      setStatus('success');
      setForm(initialForm);
      setTimeout(() => setStatus('idle'), 4000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card space-y-5" noValidate>
      {isDemo && (
        <div className="rounded-xl bg-accent-50 p-4 text-sm text-accent-800">
          ⚡ Modo demonstração: este formulário não envia dados reais.
        </div>
      )}

      {/* Honeypot - invisible to users */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {/* Name */}
      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-surface-700">
          Nome <span className="text-red-500">*</span>
        </label>
        <input
          id="name"
          type="text"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className={`w-full rounded-xl border ${errors.name ? 'border-red-400' : 'border-surface-200'} bg-white px-4 py-3 text-sm text-surface-900 placeholder-surface-400 transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200`}
          placeholder="Seu nome completo"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? 'name-error' : undefined}
        />
        {errors.name && <p id="name-error" className="mt-1 text-xs text-red-500">{errors.name}</p>}
      </div>

      {/* Contact */}
      <div>
        <label htmlFor="contact" className="mb-1.5 block text-sm font-medium text-surface-700">
          Telefone ou E-mail <span className="text-red-500">*</span>
        </label>
        <input
          id="contact"
          type="text"
          value={form.contact}
          onChange={(e) => setForm({ ...form, contact: e.target.value })}
          className={`w-full rounded-xl border ${errors.contact ? 'border-red-400' : 'border-surface-200'} bg-white px-4 py-3 text-sm text-surface-900 placeholder-surface-400 transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200`}
          placeholder="(11) 99999-9999 ou email@exemplo.com"
          aria-invalid={!!errors.contact}
          aria-describedby={errors.contact ? 'contact-error' : undefined}
        />
        {errors.contact && <p id="contact-error" className="mt-1 text-xs text-red-500">{errors.contact}</p>}
      </div>

      {/* Service */}
      <div>
        <label htmlFor="service" className="mb-1.5 block text-sm font-medium text-surface-700">
          Serviço de Interesse <span className="text-red-500">*</span>
        </label>
        <select
          id="service"
          value={form.service}
          onChange={(e) => setForm({ ...form, service: e.target.value })}
          className={`w-full rounded-xl border ${errors.service ? 'border-red-400' : 'border-surface-200'} bg-white px-4 py-3 text-sm text-surface-900 transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200`}
          aria-invalid={!!errors.service}
        >
          <option value="">Selecione um serviço</option>
          {siteConfig.services.map((s) => (
            <option key={s.slug} value={s.title}>{s.title}</option>
          ))}
          <option value="outro">Outro</option>
        </select>
        {errors.service && <p className="mt-1 text-xs text-red-500">{errors.service}</p>}
      </div>

      {/* Region */}
      <div>
        <label htmlFor="region" className="mb-1.5 block text-sm font-medium text-surface-700">
          Região ou CEP
        </label>
        <input
          id="region"
          type="text"
          value={form.region}
          onChange={(e) => setForm({ ...form, region: e.target.value })}
          className="w-full rounded-xl border border-surface-200 bg-white px-4 py-3 text-sm text-surface-900 placeholder-surface-400 transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"
          placeholder="Bairro, cidade ou CEP"
        />
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-surface-700">
          Mensagem <span className="text-surface-400">(opcional)</span>
        </label>
        <textarea
          id="message"
          rows={3}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full rounded-xl border border-surface-200 bg-white px-4 py-3 text-sm text-surface-900 placeholder-surface-400 transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200 resize-none"
          placeholder="Descreva brevemente o que precisa..."
        />
      </div>

      {/* Consent */}
      <div>
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={form.consent}
            onChange={(e) => setForm({ ...form, consent: e.target.checked })}
            className="mt-1 h-4 w-4 rounded border-surface-300 text-primary-600 focus:ring-primary-500"
            aria-invalid={!!errors.consent}
          />
          <span className="text-sm text-surface-600">
            Aceito o{' '}
            <a href="/privacidade" className="underline text-primary-600 hover:text-primary-700">
              aviso de privacidade
            </a>{' '}
            e concordo que meus dados sejam utilizados para contato. <span className="text-red-500">*</span>
          </span>
        </label>
        {errors.consent && <p className="mt-1 text-xs text-red-500">{errors.consent}</p>}
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={status === 'sending'}
        className="btn-primary w-full py-4 text-base"
      >
        {status === 'sending' ? 'Enviando...' : status === 'success' ? '✓ Enviado!' : status === 'error' ? 'Erro ao enviar' : 'Solicitar Orçamento'}
      </button>

      {status === 'success' && (
        <div className="rounded-xl bg-green-50 p-4 text-sm text-green-700 text-center" role="alert">
          {isDemo
            ? '📋 Modo demonstração — formulário simulado com sucesso. Em produção, os dados seriam enviados.'
            : '✓ Recebemos sua solicitação! Entraremos em contato em até 24 horas.'}
        </div>
      )}

      {status === 'error' && (
        <div className="rounded-xl bg-red-50 p-4 text-sm text-red-700 text-center" role="alert">
          ✗ Ocorreu um erro ao enviar. Tente novamente ou ligue para {siteConfig.nap.phoneFormatted}.
        </div>
      )}
    </form>
  );
}