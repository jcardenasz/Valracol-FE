import test from 'node:test';
import assert from 'node:assert/strict';
import { listMessage, formMessage, waUrl, greeting } from '../src/lib/whatsapp.js';

const items = [
  { line: 'Válvulas', desc: 'Válvula de compuerta 2″', qty: '4', unit: 'und' },
  { line: 'Bolsas y plásticos', desc: 'Bolsa negra', qty: '1000', unit: 'rollos' },
];

test('lista con dos ítems', () => {
  assert.equal(
    listMessage(items),
    'Hola, Valracol. Quiero cotizar:\n1. Válvula de compuerta 2″ (Válvulas), 4 unidades\n2. Bolsa negra (Bolsas y plásticos), 1000 rollos',
  );
});

test('lista vacía', () => {
  assert.equal(listMessage([]), 'Hola, Valracol. Quiero cotizar:\n');
});

test('la URL codifica el texto', () => {
  assert.equal(waUrl(greeting), 'https://wa.me/?text=Hola%2C%20Valracol.%20Quiero%20cotizar.');
});

test('formulario sin lista usa el saludo y omite campos vacíos', () => {
  const m = formMessage({ name: 'Ana', phone: '300', company: ' ' }, []);
  assert.equal(m, `${greeting}\n\nMis datos:\nNombre: Ana\nCelular: 300`);
});
