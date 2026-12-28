import { SITE } from '../config.js';

export const hasEndpoint = () => SITE.formEndpoint.startsWith('https://');
export const canSell = () => hasEndpoint() && !!SITE.bank.number && !!SITE.bank.owner;

const pad = (n) => String(n).padStart(2, '0');

// Mã ngắn, dễ gõ vào nội dung chuyển khoản. Bỏ 0, O, 1, I để khỏi nhầm.
export function newId(prefix) {
  const d = new Date();
  const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const tail = Array.from(crypto.getRandomValues(new Uint8Array(4)), (b) => abc[b % abc.length]).join('');
  return prefix + pad(d.getFullYear() % 100) + pad(d.getMonth() + 1) + pad(d.getDate()) + tail;
}

export async function send(type, fields, ...files) {
  const body = new FormData();
  body.append('type', type);
  Object.entries(fields).forEach(([k, v]) => body.append(k, v));
  files.filter(Boolean).forEach((f) => body.append('attachment', f));
  const res = await fetch(SITE.formEndpoint, { method: 'POST', body, headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error('Form endpoint returned ' + res.status);
}
