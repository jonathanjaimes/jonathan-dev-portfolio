import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { Link } from 'react-router-dom';
import * as api from '@/api';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { profile } from '@/data/profile';
import { Field } from '@/components/ui/Field';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Spinner } from '@/components/ui/States';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const initialState: FormState = { name: '', email: '', subject: '', message: '' };

export function ContactPage() {
  useDocumentTitle('Contacto');

  const [form, setForm] = useState<FormState>(initialState);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [generalError, setGeneralError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  function update(field: keyof FormState) {
    return (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((current) => ({ ...current, [field]: event.target.value }));
      setFieldErrors((current) => {
        if (!current[field]) return current;
        const { [field]: _removed, ...rest } = current;
        return rest;
      });
    };
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setGeneralError(null);
    setSuccess(null);
    setFieldErrors({});

    try {
      const response = await api.sendContactMessage(form);
      setSuccess(response.message);
      setForm(initialState);
    } catch (cause) {
      const error = api.toApiError(cause);
      setGeneralError(error.message);
      if (Array.isArray(error.details)) {
        const mapped: Record<string, string> = {};
        for (const detail of error.details as { field: string; message: string }[]) {
          mapped[detail.field] = detail.message;
        }
        setFieldErrors(mapped);
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="shell py-14">
      <SectionHeading
        as="h1"
        eyebrow="Contacto"
        title="Cuéntame qué necesitas"
        description="Respondo en menos de 48 horas laborables. Si el proyecto no encaja con lo que hago, te lo diré y te recomendaré a alguien."
      />

      <div className="mt-12 grid gap-10 lg:grid-cols-[1.3fr_1fr]">
        <form className="surface p-7" onSubmit={handleSubmit} noValidate>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field
              id="contact-name"
              label="Nombre"
              value={form.name}
              onChange={update('name')}
              error={fieldErrors.name}
              autoComplete="name"
              required
            />
            <Field
              id="contact-email"
              label="Correo electrónico"
              type="email"
              value={form.email}
              onChange={update('email')}
              error={fieldErrors.email}
              autoComplete="email"
              required
            />
          </div>

          <div className="mt-5">
            <Field
              id="contact-subject"
              label="Asunto"
              value={form.subject}
              onChange={update('subject')}
              placeholder="App nueva, rediseño, consultoría…"
            />
          </div>

          <div className="mt-5">
            <Field
              as="textarea"
              id="contact-message"
              label="Mensaje"
              value={form.message}
              onChange={update('message')}
              error={fieldErrors.message}
              placeholder="Contexto del proyecto, plazos, presupuesto aproximado…"
              required
            />
          </div>

          {generalError && (
            <p className="mt-5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-300" role="alert">
              {generalError}
            </p>
          )}

          {success && (
            <p
              className="mt-5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300"
              role="status"
            >
              {success}
            </p>
          )}

          <button type="submit" className="btn-primary mt-7 w-full sm:w-auto" disabled={submitting}>
            {submitting ? (
              <>
                <Spinner /> Enviando…
              </>
            ) : (
              'Enviar mensaje'
            )}
          </button>

          <p className="mt-4 text-xs text-mist-500">
            Este formulario es una demo: no se envía nada a ningún servidor externo.
          </p>
        </form>

        <aside className="space-y-4">
          <div className="surface p-6">
            <h2 className="text-sm font-semibold text-mist-100">Datos de contacto</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <span className="block text-xs text-mist-500">Correo</span>
                <a href={`mailto:${profile.email}`} className="link-underline">
                  {profile.email}
                </a>
              </li>
              <li>
                <span className="block text-xs text-mist-500">Ubicación</span>
                {profile.location}
              </li>
              <li>
                <span className="block text-xs text-mist-500">Disponibilidad</span>
                <span className="text-emerald-400">{profile.availability}</span>
              </li>
            </ul>
          </div>

          <div className="surface p-6">
            <h2 className="text-sm font-semibold text-mist-100">Cómo trabajo</h2>
            <ol className="mt-4 space-y-3 text-sm text-mist-400">
              <li>
                <strong className="text-mist-100">1. Llamada de 30 minutos.</strong> Entiendo el
                problema y el contexto antes de hablar de dinero.
              </li>
              <li>
                <strong className="text-mist-100">2. Propuesta escrita.</strong> Alcance, plazo y
                precio cerrado, con lo que queda fuera bien explícito.
              </li>
              <li>
                <strong className="text-mist-100">3. Trabajo en iteraciones.</strong> Entregas cada
                dos semanas con demo funcional, no con informes.
              </li>
            </ol>
          </div>

          <div className="surface p-6">
            <h2 className="text-sm font-semibold text-mist-100">¿Ya eres suscriptor?</h2>
            <p className="mt-2 text-sm text-mist-400">
              Las dudas técnicas de tus proyectos tienen prioridad si estás en el plan Pro.
            </p>
            <Link to="/dashboard" className="btn-ghost mt-4 w-full">
              Ir al dashboard
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
