// Importar el módulo
import readline from 'readline';

// Crear la interfaz
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Realizamos la pregunta al usuario
rl.question('Ingresa una frase: ', (frase) => {
  console.log(`\n====== Tratamientos de cadena ======\n`);

  // 1. length
  const fraseLength = frase.length;
  console.log(`1. Longitud de la frase es: ${fraseLength}`);

  // 2. toUpperCase
  const fraseMayusculas = frase.toUpperCase();
  console.log(`2. La frase en mayúsculas es: ${fraseMayusculas}`);

  // 3. toLowerCase
  const fraseMinus = frase.toLowerCase();
  console.log(`3. La frase en minúsculas es: ${fraseMinus}`);

  // 4. trim
  const fraseSinEspacios = frase.trim();
  console.log(`4. La frase sin espacios es: '${fraseSinEspacios}'`);

  // 5. substring
  const fraseSub = frase.substring(0, 5);
  console.log(`5. La subcadena de la frase es: '${fraseSub}'`);

  //6.slice
    const subCadenaSlice = frase.slice(0, 5);
    console.log(`6. Los ultimos 5 caracteres de la frase son: '${subCadenaSlice}'`);

    //7.replace
    const fraseReemplazada = frase.replace('hola' , 'adiós');
    console.log(`7. La frase con 'hola' reemplazada por 'adiós' es: '${fraseReemplazada}'`);

    //8.replaceAll
    const fraseReemplazadaAll = frase.replaceAll('hola', 'adios');
    console.log(`8. La frase con todas las ocurrencias de 'hola' reemplazadas por 'adios' es: '${fraseReemplazadaAll}'`);

    //9.split divide la frasee en en palabras separandolas por un epacio
    const frasePartes = frase.split(' ');
    console.log(`9. La frase dividida en palabras es: ${frasePartes}`);


    //10.incluidos
    const contieneHola = frase.includes('hola');
    console.log(`10. La frase contiene la palabra 'hola': ${contieneHola}`);

    //11.indexOf
    const indiceHola = frase.indexOf('hola');
    console.log(`11. El índice de la primera ocurrencia de 'hola' es: ${indiceHola}`); 
    
    //12.startsWith
    const empiezaConHola = frase.startsWith('hola');
    console.log(`12. La frase empieza con 'hola': ${empiezaConHola}`);
    
    //13.edsWith
    const terminaConAdios = frase.endsWith('adiós');
    console.log(`13. La frase termina con 'adiós': ${terminaConAdios}`);
  rl.close();
});
