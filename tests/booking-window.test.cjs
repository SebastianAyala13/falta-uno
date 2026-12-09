const { test } = require('node:test');
const assert = require('node:assert/strict');
const { loadTs } = require('./load-ts.cjs');
const { generarSlots, diaSemanaDe } = loadTs('lib/slots.ts');

const fecha = '2026-12-06';
const turno = { hora_apertura: '18:00', hora_cierre: '21:15', duracion_min: 90, precio: 75000 };
const calcular = (franjas, reservas = [], ahora = 0) => generarSlots(franjas, reservas, fecha, ahora);

test('el domingo usa el índice 0 incluso en zonas horarias extremas', () => {
  assert.equal(diaSemanaDe(fecha), 0);
  assert.equal(diaSemanaDe('2026-12-07'), 1);
});

test('solo ofrece turnos completos y mantiene el precio por los 90 minutos', () => {
  assert.deepEqual(calcular([turno]), [
    { hora_inicio: '18:00', hora_fin: '19:30', precio: 75000, ocupado: false },
    { hora_inicio: '19:30', hora_fin: '21:00', precio: 75000, ocupado: false },
  ]);
});

test('una reserva que termina en el límite libera el turno siguiente', () => {
  const reservas = [{ hora_inicio: '18:00:00', hora_fin: '19:30:00' }];
  assert.deepEqual(calcular([turno], reservas).map(s => s.ocupado), [true, false]);
});

test('el turno deja de estar disponible en el instante exacto de inicio en Colombia', () => {
  const inicio = Date.parse('2026-12-06T18:00:00-05:00');
  assert.equal(calcular([turno], [], inicio - 1)[0].ocupado, false);
  assert.deepEqual(calcular([turno], [], inicio).map(s => s.ocupado), [true, false]);
});

test('ordena franjas sin inventar turnos durante la pausa de la cancha', () => {
  const temprano = { ...turno, hora_apertura: '14:00', hora_cierre: '15:30' };
  assert.deepEqual(calcular([turno, temprano]).map(s => s.hora_inicio), ['14:00', '18:00', '19:30']);
});

test('rechaza precios inválidos y permite reservar turnos gratuitos', () => {
  for (const precio of [-1, NaN, Infinity]) {
    assert.throws(() => calcular([{ ...turno, precio }]), /inválidos/);
  }
  assert.equal(calcular([{ ...turno, precio: 0 }])[0].precio, 0);
});
