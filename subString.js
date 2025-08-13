//Un sistema de gestion de pedidos recibe codigos de seguimiento en el formato:-2025-00045, se necesita extraer el año del peddido y el numero de orden usando el metodo substring()
//requisitos:
//1.extraer el año del pedido (2025) y el numero de orden (00045) usando el metodo substring()

import readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin, 
    output: process.stdout
});

rl.question('Ingresa el código de seguimiento (formato: PED-2025-00045): ', (codigo) =>
{

const año = codigo.substring(4, 8);
const numeroOrden = codigo.substring(9);

console.log(`Año del pedido: ${año}`);
console.log(`Número de orden: ${numeroOrden}`);

    rl.close();


})
