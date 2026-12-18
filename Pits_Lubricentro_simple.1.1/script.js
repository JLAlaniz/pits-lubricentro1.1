// Datos del lubricentro
const servicios = [
  { id: 1, nombre: 'Cambio de aceite y filtro', precio: 12000 },
  { id: 2, nombre: 'Alineación y balanceo', precio: 18000 },
  { id: 3, nombre: 'Lavado completo', precio: 8000 },
  { id: 4, nombre: 'Engrase general', precio: 9500 },
  { id: 5, nombre: 'Revisión de frenos', precio: 15000 }
];
const productos = [
  { id: 1, nombre: 'Aceite 10W40 1L', precio: 9800 },
  { id: 2, nombre: 'Aceite 5W30 1L', precio: 11500 },
  { id: 3, nombre: 'Filtro de aceite', precio: 6500 },
  { id: 4, nombre: 'Filtro de aire', precio: 7200 },
  { id: 5, nombre: 'Refrigerante 4L', precio: 8900 }
];

// Elementos de la página
const ventaForm = document.getElementById('venta-form');
const clienteInput = document.getElementById('cliente');
const patenteInput = document.getElementById('patente');
const servicioSelect = document.getElementById('servicio');
const productosContainer = document.getElementById('productos-container');
const addProductoButton = document.getElementById('add-producto');
const clearButton = document.getElementById('clear');
const output = document.getElementById('output');

let isError = false;

// Busca en una lista el elemento con ese id y lo devuelve
function buscarPorId(lista, id) {
  return lista.find((item) => item.id === Number(id));
}

// Devuelve el valor como texto con dos decimales
function formatearPesos(valor) {
  return '$ ' + valor.toFixed(2);
}

// Devuelve true si la patente tiene formato ABC123 o AB123CD
function validarPatente(texto) {
  const regex = /^([A-Z]{3}\d{3}|[A-Z]{2}\d{3}[A-Z]{2})$/;
  return regex.test(texto);
}

function cargarOpciones(select, lista) {
  for (const item of lista) {
    select.insertAdjacentHTML('beforeend', `<option value="${item.id}">${item.nombre} - ${formatearPesos(item.precio)}</option>`);
  }
}

function mostrarError(mensaje) {
  alert(mensaje);
  isError = true;
}

function addProducto() {
  let opciones = '';
  for (const p of productos) {
    opciones += `<option value="${p.id}">${p.nombre} - ${formatearPesos(p.precio)}</option>`;
  }
  const HTMLString = `
    <div class="fila-producto">
      <select class="producto-select">
        <option value="">Seleccioná un producto</option>
        ${opciones}
      </select>
      <input type="number" class="producto-cantidad" min="1" placeholder="Cantidad" />
    </div>`;
  productosContainer.insertAdjacentHTML('beforeend', HTMLString);
}

// Recorre las filas de productos, valida y devuelve la lista de ítems
function getProductosSeleccionados() {
  const filas = document.querySelectorAll('.fila-producto');
  const items = [];

  for (const fila of filas) {
    const idProducto = fila.querySelector('.producto-select').value;
    const cantidadTexto = fila.querySelector('.producto-cantidad').value;

    if (idProducto === '' && cantidadTexto === '') {
      continue; // fila vacía: se ignora
    }

    const cantidad = Number(cantidadTexto);
    if (idProducto === '' || cantidad < 1) {
      mostrarError('Completá el producto y una cantidad mayor a 0 en cada fila.');
      return items;
    }

    const producto = buscarPorId(productos, idProducto);
    items.push({ nombre: producto.nombre, cantidad: cantidad, subtotal: producto.precio * cantidad });
  }
  return items;
}

// Suma los subtotales de una lista de ítems y devuelve el total
function sumarSubtotales(items) {
  let total = 0;
  for (const item of items) {
    total += item.subtotal;
  }
  return total;
}

function generarTicket(e) {
  e.preventDefault();
  isError = false;

  const cliente = clienteInput.value.trim();
  const patente = patenteInput.value.trim().toUpperCase();
  const servicio = buscarPorId(servicios, servicioSelect.value);

  if (cliente === '') {
    mostrarError('Escribí el nombre del cliente.');
    return;
  }
  if (!validarPatente(patente)) {
    mostrarError('Patente inválida. Usá el formato ABC123 o AB123CD.');
    return;
  }
  if (!servicio) {
    mostrarError('Elegí un servicio.');
    return;
  }

  const items = getProductosSeleccionados();
  if (isError) {
    return;
  }

  const total = servicio.precio + sumarSubtotales(items);

  let filasProductos = '';
  for (const item of items) {
    filasProductos += `<tr><td>${item.nombre}</td><td>${item.cantidad}</td><td>${formatearPesos(item.subtotal)}</td></tr>`;
  }

  output.innerHTML = `
    <h3>PITS LUBRICENTRO</h3>
    <p style="text-align:center">Presupuesto · ${new Date().toLocaleDateString('es-AR')}</p>
    <hr>
    <p><strong>Cliente:</strong> ${cliente}</p>
    <p><strong>Patente:</strong> ${patente}</p>
    <table>
      <tr><th>Detalle</th><th>Cant.</th><th>Importe</th></tr>
      <tr><td>${servicio.nombre}</td><td>1</td><td>${formatearPesos(servicio.precio)}</td></tr>
      ${filasProductos}
    </table>
    <p class="total">TOTAL: ${formatearPesos(total)}</p>
  `;

  output.classList.remove('hide');
}

function clearForm() {
  ventaForm.reset();
  productosContainer.innerHTML = '';
  output.innerHTML = '';
  output.classList.add('hide');
  addProducto();
}

cargarOpciones(servicioSelect, servicios);
addProducto();

addProductoButton.addEventListener('click', addProducto);
ventaForm.addEventListener('submit', generarTicket);
clearButton.addEventListener('click', clearForm);
