/**
 * Web-only: stop Chrome/Edge autofill from painting inputs light blue with
 * black text on the dark theme. Safe no-op on iOS / Android.
 */
import { useEffect } from 'react';
import { Platform } from 'react-native';

const STYLE_ID = 'autofill-fix';

export function useAutofillFix(_background: string, textColor: string) {
  useEffect(() => {
    if (Platform.OS !== 'web') return;

    // `document` is typed as any so this compiles without the "dom" lib
    const doc = (globalThis as any).document;
    if (!doc) return;

    let el = doc.getElementById(STYLE_ID);
    if (!el) {
      el = doc.createElement('style');
      el.id = STYLE_ID;
      doc.head.appendChild(el);
    }
    el.textContent = `
      input:-webkit-autofill,
      input:-webkit-autofill:hover,
      input:-webkit-autofill:focus,
      input:-webkit-autofill:active {
        -webkit-text-fill-color: ${textColor} !important;
        caret-color: ${textColor} !important;
        transition: background-color 9999s ease-in-out 0s;
      }
    `;
  }, [textColor]);
}