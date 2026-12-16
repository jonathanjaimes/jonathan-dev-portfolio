import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { cx } from '@/lib/cx';

interface BaseFieldProps {
  id: string;
  label: string;
  error?: string;
  hint?: string;
}

export interface TextFieldProps
  extends BaseFieldProps,
    Omit<InputHTMLAttributes<HTMLInputElement>, 'id' | 'className'> {
  as?: 'input';
}

export interface TextAreaFieldProps
  extends BaseFieldProps,
    Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'id' | 'className'> {
  as: 'textarea';
}

export type FieldProps = TextFieldProps | TextAreaFieldProps;

/** Campo de formulario accesible: etiqueta, ayuda y error ligados por id. */
export function Field(props: FieldProps) {
  const { id, label, error, hint, ...rest } = props;
  const describedBy = [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean).join(' ');

  return (
    <div>
      <label className="label" htmlFor={id}>
        {label}
      </label>

      {props.as === 'textarea' ? (
        <textarea
          id={id}
          className={cx('input min-h-32 resize-y', error && 'border-rose-500/70')}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy || undefined}
          {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
        />
      ) : (
        <input
          id={id}
          className={cx('input', error && 'border-rose-500/70')}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy || undefined}
          {...(rest as InputHTMLAttributes<HTMLInputElement>)}
        />
      )}

      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-mist-500">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="field-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
