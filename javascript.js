let precio = {};
let imagenes = {};

let saldo = 950;
let total = 0;

let carrito = [];
let ticket = [];

fetch("productos.json")
  .then(res => res.json())
  .then(data => { 
    data.forEach(
      prod => 
    {
      precio[prod.nombre] = prod.precio;
      imagenes[prod.nombre] = prod.imagen;
    } 
                );
    actualizarCartelera(); 
  })
  .catch(err => console.error("Error al cargar productos.json:", err));

function agregarAlCarrito(producto) {
  const costo = precio[producto]

  if (saldo - costo < 0) return;

  if (carrito.length >= 5) return;

  ticket.push(producto)
  carrito.push(producto)

  total += costo
  saldo -= costo
  actualizarCarrito()
  actualizarCartelera()

  Swal.fire({
    title: 'Producto agregado',
    text: `Se agregó ${producto} al carrito`,
    icon: 'success',
    toast: true,
    position: 'top-end',
    showConfirmButton: false,
    timer: 1200,
    timerProgressBar: true,
    didOpen: (toast) => {
      toast.addEventListener('mouseenter', Swal.stopTimer)
      toast.addEventListener('mouseleave', Swal.resumeTimer)
    }
  })

    setTimeout(noHayMasPlata, 1600)

}
function noHayMasPlata() {
  const productos = Object.keys(precio);
  
  if (productos.every(producto => precio[producto] > saldo)) {
    Swal.fire({
      title: "Saldo insuficiente",
      text: "No tienes saldo suficiente para más productos. ¿Quieres seguir con la compra?",
      icon: "warning",
      confirmButtonText: 'Comprar',
      confirmButtonColor: "#2e7d32",
    }).then((result) => {
      if (result.isConfirmed) {
        comprarProductos();
      }
    })
  }
}

function actualizarCartelera() {
  const productos = ["banana", "manzana", "carne", "huevos", "pan", "arroz"];
  productos.forEach(producto => {
    const costo = precio[producto];
    const div = document.getElementById("deshabilitar_" + producto);

    if (saldo < costo) {
      div.classList.add("deshabilitado");
    } else {
      div.classList.remove("deshabilitado");
    }
  });
}

function actualizarCarrito() {
  for (let i = 0; i < 5; i++) {
    let slot = document.getElementById("slot" + i)
    slot.innerHTML = ""
    if (carrito[i]) {
      let img = document.createElement("img")
      img.src = imagenes[carrito[i]]
      slot.appendChild(img)
    }
  }
  document.getElementById("total").textContent = total
  document.getElementById("saldo").textContent = saldo
}

function borrarCarrito(){
  carrito = []
  total = 0
  actualizarCarrito()
}

//------------Comprar Productos---------------

function comprarProductos(){
  mostrarTicket()
  guardarTicketEnHistorial(ticket)

  borrarCarrito()
  ticket = []
  saldo = 950
  
  actualizarCartelera()
  document.getElementById("saldo").textContent = saldo
}

//------------Ticket---------------

function mostrarTicket() {
  let listadoTotal = ticket.map(item => ({ Producto: item, Precio: precio[item], Imagen: imagenes[item] }));

  if (listadoTotal.length === 0) {
    return
  }

  const overlay = document.getElementById("overlay");
  const contenido = document.getElementById("contenido-ticket");

  contenido.innerHTML = "";

  let totalGastado = 0;
  listadoTotal.forEach(item => {
    totalGastado += item.Precio;
    const linea = document.createElement("p");

    const productoContainer = document.createElement("div");
    productoContainer.className = "producto-container";

    const img = document.createElement("img");
    img.src = item.Imagen;
    img.alt = item.Producto;

    const nombre = document.createElement("span");
    nombre.textContent = item.Producto;

    productoContainer.appendChild(img);
    productoContainer.appendChild(nombre);

    const precioSpan = document.createElement("span");
    precioSpan.className = "precio";
    precioSpan.textContent = `$${item.Precio}`;

    linea.appendChild(productoContainer);
    linea.appendChild(precioSpan);

    contenido.appendChild(linea);
  });

  const totalLinea = document.createElement("div");
  totalLinea.className = "total-centro";
  totalLinea.textContent = `Total: $${totalGastado}`;

  contenido.appendChild(totalLinea);
  
  overlay.style.display = "flex";
}

function cerrarTicket(){
  document.getElementById("overlay").style.display = "none";
}

//------------sessionStorage de Tickets---------------

let numero = 0;

function guardarTicketEnHistorial(ticketActual) {
  let historial = JSON.parse(sessionStorage.getItem("historialTickets")) || [];

  numero += 1;
  let ticket = {[`Compra Numero: ${numero}`]: {productos: ticketActual}};
  historial.push(ticket);

  sessionStorage.setItem("historialTickets", JSON.stringify(historial));
}