const API = "http://localhost:4000/productos";
let editando = null;

const form = document.getElementById("form");
const lista = document.getElementById("lista");

// GUARDAR / EDITAR
form.addEventListener("submit", async e => {
    e.preventDefault();

    const data = {
        nombre: nombre.value,
        descripcion: descripcion.value,
        precio: precio.value,
        stock: stock.value,
        categoria: categoria.value
    };

    if (editando) {
        await fetch(`${API}/${editando}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });
        editando = null;
    } else {
        await fetch(API, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });
    }

    form.reset();
    cargar();
});

// CARGAR PRODUCTOS
async function cargar() {
    const res = await fetch(API);
    const datos = await res.json();

    lista.innerHTML = "";

    datos.forEach(p => {
        lista.innerHTML += `
        <tr>
            <td>${p.nombre}</td>
            <td>${p.precio}</td>
            <td>${p.stock}</td>
            <td>${p.categoria}</td>
            <td>
                <button onclick="editar('${p._id}')">Editar</button>
                <button onclick="eliminar('${p._id}')">Eliminar</button>
            </td>
        </tr>`;
    });
}

// ELIMINAR
async function eliminar(id) {
    if (confirm("¿Eliminar producto?")) {
        await fetch(`${API}/${id}`, { method: "DELETE" });
        cargar();
    }
}

// EDITAR (🔥 AHORA SÍ FUNCIONA COMPLETO)
async function editar(id) {
    const res = await fetch(`${API}/${id}`);
    const p = await res.json();

    nombre.value = p.nombre;
    descripcion.value = p.descripcion;
    precio.value = p.precio;
    stock.value = p.stock;
    categoria.value = p.categoria;

    editando = id;
}

cargar();