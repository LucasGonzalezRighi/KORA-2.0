'use client';

import { useFormContext } from 'react-hook-form';

import { adminCopy } from '@/i18n/dictionaries/admin';

import { TextAreaField, TextField } from '../Field';
import { useEditorUi } from './EditorUi';

type LocalizedFieldProps = {
  /** Ruta del `LocalizedText` en el formulario, p. ej. `content.body.2.text`. */
  name: string;
  label: string;
  multiline?: boolean;
  rows?: number;
};

/**
 * Un texto traducible: muestra el idioma de la pestaña activa. Cambiar de
 * pestaña remonta el campo (`key`), y react-hook-form lo carga con el valor de
 * ese idioma, que nunca se pierde porque los campos no se desregistran.
 */
export function LocalizedField({ name, label, multiline = false, rows }: LocalizedFieldProps) {
  const { register } = useFormContext();
  const { locale, missing } = useEditorUi();

  const path = `${name}.${locale}`;
  const props = {
    label: `${label} · ${adminCopy.locales[locale]}`,
    lang: locale,
    highlight: missing?.has(name.replace(/^content\./, '')) ?? false,
    ...register(path),
  };

  return multiline ? (
    <TextAreaField key={path} rows={rows} {...props} />
  ) : (
    <TextField key={path} {...props} />
  );
}
