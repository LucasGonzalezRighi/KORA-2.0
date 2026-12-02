'use client';

import { createContext, useContext } from 'react';

import { DEFAULT_LOCALE, type Locale } from '@/i18n/config';

/**
 * Estado de la pantalla del editor que necesitan los campos sueltos: en qué
 * idioma se escribe y, después de un intento de publicar, qué falta (rutas
 * relativas a `content`, como las da `missingFields`).
 */
type EditorUi = { locale: Locale; missing: ReadonlySet<string> | null };

export const EditorUiContext = createContext<EditorUi>({ locale: DEFAULT_LOCALE, missing: null });

export const useEditorUi = () => useContext(EditorUiContext);
