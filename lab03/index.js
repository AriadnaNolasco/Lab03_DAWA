const fs = require('fs');

const readable = fs.createReadStream('datos.txt', { encoding: 'utf8' });
/*readable.on('data', (chunck) => console.log('Fragmento recibido: ', chunck));
readable.on('end', () => console.log('Lectura completada'));
readable.on('error', err => console.error('Error: ', err));
*/

const writable = fs.createWriteStream('salida.txt');
/*writable.write('Este es un mensaje de prueba.\n');
writable.end('Fin del mensaje.');
writable.on('finish', () => console.log('Escritura completada.')); */

/*
const zlib = require('zlib');
const readStream = fs.createReadStream('entrada.txt');
const writeStream = fs.createWriteStream('entrada.txt.gz'); 
const gzip = zlib.createGzip();
readStream.pipe(gzip).pipe(writeStream);*/

readable.on('data', chunk => {
    if (!writable.write(chunk)) {
        console.log('se hace pausa');
        readable.pause();
    }
});
writable.on('drain', () => {
    console.log('continua');
    readable.resume();
})
    


/*backpressure: origen genera mas datos de lo que un cliente puede obtener

21: recibe la data
22: consulta si esta disponible si no esta disponible se hace pausa a la lectura (define un tamño fijo de memoria)
26: pasa al metodo drain para que continue*/