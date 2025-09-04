//Promesas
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

const id = 30;

//getSalario(id)
//    .then(salario => console.log( salario ) )
//    .catch(e => console.log( e ) );

//getEmpleado(id)
//    .then(empleado => console.log ( empleado ) )
//    .catch( e => console.log(e) );
/*
getEmpleado(id)
    .then( empleado => {
        getSalario( id )
            .then( salario => {
                console.log( `Salario: ${salario} \nEmpleado: ${empleado}` )
            })
            .catch(e => console.log( e ))
    })
    .catch(e => console.log( e ) );
*/

//Promesas en cadena

let nombre;

getEmpleado(id)
    .then( empleado => {
        nombre = empleado
        return getSalario( id ) 
    })
    .then(salario => console.log( `Empleado: ${nombre} \nSalario ${salario}` ))
    .catch(e => console.log(e))