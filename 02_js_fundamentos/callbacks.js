//Forma tradicional de un callback 
const getUsuarioByID = (id) => {
    
    const usuario = {
        id,
        nombre: `Alexis`,
    }

    setTimeout(() => {
        console.log(usuario);
    }, 1500);
}

getUsuarioByID(10);

//Forma más moderna de un callback

const getUsuarioById = (id, callback) => {

    const usuario = {
        id,
        nombre: `Alexis`,
    }

    setTimeout(() => {
        callback(usuario);
    }, 1500);
}

getUsuarioById(10,( usuario)=>{
    console.log(usuario);
});

//callback = son una funcion que se mandan como argumento a otra funcion