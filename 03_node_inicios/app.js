
const { crearArchivo } = require('./helpers/multiplicar')

//Limpia automaticamente la consola 
console.clear();

//console.log(process.argv)

const [,,args3='base=5'] = process.argv;
const [,base = 5] = args3.split('=')

console.log(base);




//const base = 34;

crearArchivo( base )
    .then( nombreArchivo => console.log(nombreArchivo,'creado'))
    .catch(e => console.log(e))

