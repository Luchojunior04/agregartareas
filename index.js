const textoInput = document.getElementById("textoInput")
const botonBtn = document.getElementById("botonBtn")
const tareas = document.getElementById("Tareas")

let listaTareas = []

function actulizarLista() {
    tareas.innerHTML = ""
    for (let i = 0; i < listaTareas.length; i++) {

        const div = document.createElement("div")
        div.className = "tarea"
        tareas.appendChild(div)

        const P = document.createElement("p")
        P.textContent = listaTareas[i] 
        div.appendChild(P)

        const boton = document.createElement("button")
        boton.textContent = "eliminar"
        div.appendChild(boton)
        boton.addEventListener("click", ()  => {
            listaTareas.splice(listaTareas, 1)
            actulizarLista()
        })
 }

}

function agregarElementos() {
    const lista = textoInput.value

    if (lista.trim() !== "") {
        listaTareas.push(lista)
        actulizarLista()
    }
    textoInput.value = ""
}

botonBtn.addEventListener("click", agregarElementos)


