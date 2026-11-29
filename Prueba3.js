const ahora = new Date();
const zonaHoraria = 'America/Mexico_City';

const hora = Number(
  ahora.toLocaleString('es-MX', {
    timeZone: zonaHoraria,
    hour: '2-digit',
    hourCycle: 'h23'
  })
);

const fecha = ahora.toLocaleDateString('es-MX', {
  timeZone: zonaHoraria
});

let saludo;

if (hora < 12) {
  saludo = '¡Buenos días, Ingeniero de IA!';
} else if (hora < 19) {
  saludo = '¡Buenas tardes, Ingeniero de IA!';
} else {
  saludo = '¡Buenas noches, Ingeniero de IA!';
}

console.log(`${saludo} Mi nombre es Alex. Hoy es ${fecha}.`);