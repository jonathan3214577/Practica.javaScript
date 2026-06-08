///Declaracion de variables
const estudiantes = [
  { id: 1, nombre: "Ana Lopez",    nota: 90 },
  { id: 2, nombre: "Carlos Ruiz",  nota: 55 },
  { id: 3, nombre: "Maria Torres", nota: 78 },
  { id: 4, nombre: "Luis Mendez",  nota: 45 },
  { id: 5, nombre: "Sofia Rios",   nota: 88 },
  { id: 6, nombre: "Pedro Soto",   nota: 62 },
];
//UN ESTUDIANTE SOLITO
const estudianteX = {
    id: 7,
    nombre : "Lucia Gomez",
    nota : 95
}

//ReFERENCIAS A DOM
const seccionEstudiantes = document.getElementById("lista-estudiantes");
const seccionPromedio  = document.getElementById("resultado-promedio");
const btnTodos = document.getElementById("btn-Todos");
const btnAprobados = document.getElementById("btn-Aprobados");
const btnReprobados = document.getElementById("btn-Reprobados");
const btnPromedio = document.getElementById("btn-Promedio");

const inputNombre = document.getElementById("input-nombre");
const inputNota = document.getElementById("input-nota");
const btnAgregar = document.getElementById("btn-agregar");

//Funciones
const crearTarjeta = (unEstudiante) => {
    const estado = unEstudiante.nota > 60 ? "Aprobado" : "Reprobado";
    const clase = unEstudiante.nota > 60 ? "aprobado" : "reprobado";

    const tarjeta = `
        <div class="tarjeta ${clase}">
            <h2>${unEstudiante.nombre}</h2>
            <p>Nota: ${unEstudiante.nota}</p>
            <p>${estado}</p>
        </div>   
    `;
    return tarjeta;
}

const renderizarLista = (estudiantesApintar) => {
   const listaTarjetas = estudiantesApintar.map(
        (unEstudiante) =>{
            const tarjeta = crearTarjeta(unEstudiante);
            return tarjeta;
        }
    );
    seccionEstudiantes.innerHTML = listaTarjetas.join("")
}
const toFixedTrunc = (num, decimales) =>{
    //10 elevado al numero de dedcimles que deseas conservar
    // CORRECCIÓN: Se cambió 'fcator' por 'factor' para que coincida abajo
    const factor = Math.pow(10,decimales);

    //multiplica corta los decimales constanrtes y belve a dividir
    const truncado = Math.trunc(num * factor) / factor;
    //retorna el string con el formato fijo final sinrenombrar
    return truncado.toFixed(decimales);
}

//EVENTOS
btnTodos.addEventListener('click', () => {
    renderizarLista(estudiantes);
});

btnAprobados.addEventListener('click', () => {
    const aprobados = estudiantes.filter((unEstudianteX) => {
        return unEstudianteX.nota > 60;
    });
    renderizarLista(aprobados);
});

btnReprobados.addEventListener('click', () => {
    const reprobados = estudiantes.filter((unEstudianteX) => {
        return unEstudianteX.nota < 60;
    });
    renderizarLista(reprobados);
});

btnPromedio.addEventListener('click', () => {
    const sumaNota = estudiantes.reduce((valorPersistente, estudiante) => {
        return valorPersistente + estudiante.nota;
    }, 0);
    
    const promedio = sumaNota / estudiantes.length;
    console.log(toFixedTrunc(promedio,2));
    seccionPromedio.innerHTML = "Promedio: " + toFixedTrunc(promedio,2);
    seccionPromedio.style.display = "block";
});

btnAgregar.addEventListener('click', () => {
    const nombre = inputNombre.value.trim();
    const nota = parseInt(inputNota.value.trim());

   
    if(nombre === "" || isNaN(nota) || nota < 0 || nota > 100) {
        alert("Por favor, ingresa un nombre y nota válidos.");
        return;
    }

    
    const nuevoEstudiante = {
        id: estudiantes.length + 1,
        nombre: nombre,
        nota: nota
    };

    estudiantes.push(nuevoEstudiante);
    renderizarLista(estudiantes);
    inputNombre.value="";
    inputNota.value="";
});

//LLAMADA A FUNCIONES
renderizarLista(estudiantes);