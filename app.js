let productos= JSON.parse(localStorage.getItem("productos")) || [];
let editId = null;

const tbody = document.querySelector("#tbody");
const modal = document.querySelector("#modal");
const form = document.querySelector("#form");

const btnCerrar = document.querySelector("#cerrar");
const btnNuevo = document.querySelector("#btnNuevo");

const nombre = document.querySelector("#nombre");
const precio = document.querySelector("#precio");
const descripcion = document.querySelector("#descripcion");
const imagen = document.querySelector("#imagen");


// ABRIR MODAL
btnNuevo.addEventListener("click", () => {
    editId = null;
    form.reset();
    modal.classList.add("show");
});


// CERRAR MODAL
btnCerrar.addEventListener("click", () => {
    modal.classList.remove("show");
});


// GUARDAR PRODUCTO
form.addEventListener("submit", (evento) => {
    evento.preventDefault();
    let imagenURL = "";
    // VALIDAR SI HAY IMAGEN
    if (imagen.files.length > 0) {
        imagenURL = URL.createObjectURL(imagen.files[0]);
    }

    const data = {
        id: editId || Date.now(),
        nombre: nombre.value,
        precio: precio.value,
        descripcion: descripcion.value,
        imagen: imagenURL
    };
   
    if (editId) {
        productos = productos.map((producto) => {
            return producto.id === editId ? data : producto;
        });
    } else {
        productos.push(data);
    }

    guardar()
    render(productos);
    modal.classList.remove("show");
    form.reset();
    console.log(productos);
});



// MOSTRAR PRODUCTOS
function render(data_productos) {

    tbody.innerHTML = "";

    data_productos.forEach((element) => {

        tbody.innerHTML += `
        <style>

            .card{
            width: 300px;
            background-color: rgb(102, 153, 211);
            border-radius: 12px;
            overflow: hidden;
            box-shadow: 0 15px 12px rgb(0,0,0, 0.15);
            transition: transform 0.3s;
            }

            .card:hover{
                transform: translateY(-5px);
            }

            img{
                width: 100%;
                height: 180px;
                object-fit: cover;
            }
            .content{
                padding: 15px;
                text-align: center;
            }

            h2{
                margin: 0 0px;
                color: white;
                font-size: 22px;
            }

            p{
                color: white;
                font-style: italic;
            }

            button{
                border-radius: 20px;
                border: none;
                cursor: pointer;
                font-style: italic;
                padding: 10px;
                transition: 0.3s;
            }

            button:hover{
                opacity: 0.8;
                transform: scale(1.1);
            }

        </style>
        <section>

            <article class="card">

                <img src="${element.imagen}" alt="">

                <div class="content">

                    <h2>${element.nombre}</h2>

                    <p>$ ${element.precio}</p>

                    <p>${element.descripcion}</p>

                    <div class="botones">

                        <button 
                            class="editar"
                            data-id="${element.id}">
                            Editar
                        </button>

                        <button 
                            class="eliminar"
                            data-id="${element.id}">
                            Eliminar
                        </button>

                    </div>

                </div>

            </article>

        </section>
        `;
    });
}



// ELIMINAR Y EDITAR
tbody.addEventListener("click", (evento) => {
    const id = Number(evento.target.dataset.id);
    // ELIMINAR
    if (evento.target.classList.contains("eliminar")) {
        productos = productos.filter(producto => producto.id !== id);
        render(productos);
        guardar()
        return;
    }


    // EDITAR
    if (evento.target.classList.contains("editar")) {
        const producto_editado = productos.find(producto => producto.id === id);
        if (producto_editado) {
            nombre.value = producto_editado.nombre;
            precio.value = producto_editado.precio;
            descripcion.value = producto_editado.descripcion;
            editId = id;

            modal.classList.add("show");
            guardar()
}
        }
    }
);



// CERRAR CON ESCAPE
document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape") {
        modal.classList.remove("show");
    }
});

function guardar() {
    localStorage.setItem("productos", JSON.stringify(productos));
}

// Render inicial con lo que haya en localStorage
render(productos);