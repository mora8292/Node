const fs = require('fs');

//Con promesas

const crearArchivo = (base = 5) => {

    return new Promise((resolve, reject) => {
        let salida =``;
        let bandera = false;
        
        for(let i=1; i<=10; i++)
            {
                salida += `${i} x ${base} = ${base*i} \n`;
            }
            fs.writeFile(`tabla-${base}.txt`,salida,() => bandera = true)
            
            resolve(`tabla-${base} creado`)
    });

}

/**
 asincrono
 const crearArchivo = async(base = 5) => {

    try{
        let salida =``;
        let bandera = false;
        
        for(let i=1; i<=10; i++)
            {
                salida += `${i} x ${base} = ${base*i} \n`;
            }
            fs.writeFile(`tabla-${base}.txt`,salida,() => bandera = true)
            
            return `tabla-${base} creado`;
    
    } catch(e){
        throw e;
    }

 */

module.exports = {
    crearArchivo
}