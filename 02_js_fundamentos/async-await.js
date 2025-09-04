//Async - Await
const empleados = [{
        id: 1,
        nombre: 'Alexis'
    },
    {
        id: 2,
        nombre: 'Juan'
    },
    {
        id: 3,
        nombre: 'Maria'
    }
]

const salarios = [{
        id: 1,
        salario: 1000
    },
    {
        id: 2,
        salario: 1500
    },
]

const getEmpleado = (id) => {
    return new Promise((resolve, reject) => {
        const empleado = empleados.find(e => e.id === id)?.nombre;
        (empleado)
        ? resolve( empleado )
        : reject( `No existe empleado con id: ${id}` );      
    });
};

const getSalario = ( id ) => {
    return new Promise( (resolve, reject) => {
        const salario= salarios.find( e => e.id === id )?.salario;
        (salario)
        ? resolve( salario )
        : reject( `No existe el salario con el id: ${id}` );
    });
}

const getInfoUsuario= async(id) => {
    try{
        const empleado = await getEmpleado(id);
        const salario = await getSalario(id);
    
        return `Empleado: ${empleado} \nSalario: ${salario}`;
    }catch(e){
        return e;
    }
}

const id = 1; 

getInfoUsuario(id)
    .then( msg => console.log(msg))
    .catch(e => console.log(e))
