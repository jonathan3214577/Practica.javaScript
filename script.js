console.log("Hola mundo");

const nombre = "Jonathan";
let apellido = "Trujillo";

console.log(nombre);
console.log(apellido);

// nombre = "Valentin"; // Correcto dejarlo comentado, const no se puede reasignar.
apellido = "Lagunas";

console.log(apellido);

// ================= Objetos de JavaScript =================
const persona = {
    nombre: "Jonathan",
    apellidos: "nombre",
    edad: 19,
    apodos: ["catador", "dotado", "gg"]
};
persona.apellidos = "TRUJILLO LAGUNAS";

console.log(persona.nombre);
console.log("===========Fin de objetos============");

// ================= Funciones de JavaScript =================
const saludar = nombreParametro => "Hola " + nombreParametro;

// Corrección: Pasamos la propiedad real del objeto sin comillas
const saludo1 = saludar(persona.nombre); 
console.log(saludo1);

// cambiar el nombre de la variable a 'saludo2' porque 'saludo' ya existía con const
const saludo2 = saludar(persona.apellidos);
console.log(saludo2);
console.log("=====Fin de funciones======");

 //================= Listas Arrays =================
console.log("=============Listas==================");

const listNumeros = [3, 5, 5, 8];
console.log(listNumeros); 

listNumeros[4] = 1111;
console.log(listNumeros);

const numerosMultiplicados = listNumeros.map((numeroEnElQueVoy) => {
    return (numeroEnElQueVoy * 3);
});
console.log(numerosMultiplicados);


const numerosEnObjetos = listNumeros.map((numeroEnElQueVoy) => {
    return { valor: numeroEnElQueVoy };
});
console.log(numerosEnObjetos);


const numX = [53, 354, 68, 55, 33];
const numerosFiltrados = numX.filter(numero => numero > 50);
console.log(numerosFiltrados);


const personas = [
    { nombre: "Vale", edad: 15 },
    { nombre: "Juan", edad: 20 }
];


const personasMayores = personas.filter((personaX) => {
    return personaX.edad > 17;
});
console.log(personasMayores);


const numerosY = [3, 6, 9, 12, 16];


const sumaNumeros = numerosY.reduce((variablePersistente, elemento) => {
    return variablePersistente + elemento;
}, 0);

console.log(sumaNumeros);