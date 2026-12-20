import {use} from 'react';
import type {ReactNode} from 'react';
// Not a public API. src/theme/Layout overrides it for the product pages.
import {Context} from '@docusaurus/core/lib/client/docusaurusContext';
import {interpolate, type InterpolateValues} from '@docusaurus/Interpolate';
import defaultTranslations from '@generated/codeTranslations';

type Message = {id?: string; message?: string; description?: string};

function getMessage(
  translations: Record<string, string>,
  {id, message}: Message,
): string {
  return translations[(id ?? message)!] ?? message ?? id!;
}

function readTranslations(): Record<string, string> {
  try {
    return use(Context).codeTranslations;
  } catch {
    // Not called while rendering.
    return defaultTranslations;
  }
}

// Replaces @docusaurus/Translate, which always uses the language of the site. This
// one reads the translations from the context, as product pages are in English.
export function translate(
  message: Message,
  values?: InterpolateValues<string, string | number>,
): string {
  return interpolate(getMessage(readTranslations(), message), values);
}

export default function Translate({
  children,
  id,
  values,
}: {
  children?: string;
  id?: string;
  values?: InterpolateValues<string, ReactNode>;
}): ReactNode {
  const {codeTranslations} = use(Context);
  return interpolate(getMessage(codeTranslations, {id, message: children}), values);
}
