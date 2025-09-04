//objetos
const deadpool ={
    nombre: 'Wade',
    apellido: 'Winston',
    poder: 'Regeneración',
    getNombre() {
        return `${this.nombre} ${this.apellido} - Poder: ${this.poder}`;
    }
}


//Si no se usa destructuración
// const nombre = deadpool.nombre;
// const apellido = deadpool.apellido;
// const poder = deadpool.poder;

//Con destructuración
//const { nombre, apellido, poder } = deadpool;
//console.log(nombre, apellido, poder);

//Si quiero agregar un dato a un objeto con destructuración
//const { nombre, apellido, poder, edad=0 } = deadpool;
//console.log(nombre, apellido, poder, edad);


//Destructuración de un objeto dentro de una función
//function imprimeHeroe({ nombre, apellido, poder }) {
//    console.log(nombre, apellido, poder);
//}
//imprimeHeroe(imprimeHeroe(deadpool));



// arreglos

const heroes = ['Deadpool', 'Superman', 'Batman'];

//Sin destructuración
//const h1 = heroes[0];
//const h2 = heroes[1];
//const h3 = heroes[2];

//Con destructuración
//const [h1, h2, h3] = heroes;
//console.log(h1, h2, h3);

//Si solo quiero los dos ultimos elementos
//const ["de esta forma se indica que no me interesa el primer elemento" , h2, h3] = heroes;

//Si quiero agregar un dato a un arreglo con destructuración
//const [h1, h2, h3, h4='Sin nombre'] = heroes;
//console.log(h1, h2, h3, h4);


//Destructuración de un arreglo dentro de una función
//function imprimeHeroes([h1, h2, h3]) {
//    console.log(h1, h2, h3);
//}
//imprimeHeroes(heroes);
