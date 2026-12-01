import { redact } from './redact.js';

let quiet = false;
export function setQuiet(q: boolean) {
  quiet = q;
}

export const log = {
  info: (...a: unknown[]) => {
    if (!quiet) console.error(redact(a.map(String).join(' ')));
  },
  warn: (...a: unknown[]) => console.error(redact('WARN ' + a.map(String).join(' '))),
  error: (...a: unknown[]) => console.error(redact('ERROR ' + a.map(String).join(' '))),
};
