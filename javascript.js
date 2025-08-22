const precio = {
  banana: 65,
  manzana: 50,
  carne: 245,
  huevos: 90,
  pan: 140,
  arroz: 110
}

const imagenes = {
  banana: "./Fotos/960px-Banana.png",
  manzana: "./Fotos/red-apple-isolated-on-white-png.webp",
  carne: "./Fotos/pngtree-a-piece-of-meat-that-is-cut-in-half-png-image_11955762.png",
  huevos: "./Fotos/fresh-chicken-eggs-in-woven-bamboo-basket-isolated-with-clipping-path-in-file-format-close-up-with-full-focus-png.webp",
  pan: "./Fotos/bread-slice-on-white-transparent-background-format-png.webp",
  arroz: "./Fotos/arroz-lucchetti-largofino-1kg.png"
}

let saldo = 950
let total = 0

let carrito = []
let ticket = []

function agregarAlCarrito(producto) {
  const costo = precio[producto]
  ticket.push(producto)
  if (saldo - costo < 0) {
      alert("Saldo insuficiente para comprar " + producto + " ❌")
      return
  }
  if (carrito.length >= 5) {
      alert("El carrito está lleno ❌")
      return
  }
  
  carrito.push(producto);

  total += costo
  saldo -= costo
  actualizarCarrito()

  console.log("----------------------------")
  console.log("Producto: " + producto);
  console.log("Costo: " + costo);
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

function mostrarTicket(){
  console.log("--------------TICKET--------------")
  let listadoTotal = ticket.map(item => ({ Producto: item, Precio: precio[item]}));
  console.table(listadoTotal);
  
  borrarCarrito()
  ticket = []
  saldo = 950
  document.getElementById("saldo").textContent = saldo;
}