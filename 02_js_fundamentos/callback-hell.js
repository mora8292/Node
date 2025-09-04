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

const getEmpleado = (id, callback) => {
    const empleado = empleados.find(e => e.id === id)?.nombre;
    if (empleado) {
        callback(null, empleado);
    } else {
        callback(`Empleado con id ${id} no encontrado`);
    }
};

const getSalario = (id, callback) => {
    //Se puede hacer referencia solo al salario con . y el nombre de la variable que esta ahi
    //y para evitar errores de cuando este vacio se le pone ? para saber si existe
    const salario = salarios.find(s => s.id === id) ?.salario;
    if (salario) {
        callback(null, salario);
    } else {
        callback(`Salario con id ${id} no encontrado`);
    }
}

const id = 3;


getEmpleado(id, (err, empleado) => {
    if (err) {
        console.log("Error");
        return console.log(err);
    }
    getSalario(id, (err, salario) => {
        if (err) {
            return console.log(err);
        }
        console.log(`El empleado:`, empleado, `tiene un salario de:`,salario);
});
});