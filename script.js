
const TOTAL_MESAS = 10;

let mesas = [];
for (let i = 1; i <= TOTAL_MESAS; i++) {
    mesas.push({ numero: i, ocupada: false, cliente: "" });
}

const availableTablesDiv = document.getElementById('availableTables');
const occupiedTablesDiv = document.getElementById('occupiedTables');
const reserveButton = document.getElementById('reserveButton');
const customerNameInput = document.getElementById('CustomerName');
const tableNumberInput = document.getElementById('TableNumber');
const reportButton = document.getElementById('reportButton');
const reportOutput = document.getElementById('reportOutput');

reserveButton.textContent = "Reservar Mesa";

function mostrarMesas() {
    availableTablesDiv.innerHTML = '';
    occupiedTablesDiv.innerHTML = '';

    mesas.forEach(mesa => {
        const mesaDiv = document.createElement('div');
        mesaDiv.className = 'table';

        const img = document.createElement('img');
        if (mesa.ocupada) {
            img.src = 'https://m.media-amazon.com/images/I/71FSuCHi6KL._AC_SL1009_.jpg'; 
            img.alt = 'Mesa ocupada';
        } else {
            img.src = 'https://m.media-amazon.com/images/I/71FSuCHi6KL._AC_SL1009_.jpg';
            img.alt = 'Mesa libre';
        }
        img.className = 'mesa-img';

        mesaDiv.appendChild(img);

        if (mesa.ocupada) {
            mesaDiv.appendChild(document.createTextNode(` Mesa ${mesa.numero} - Ocupada por ${mesa.cliente}`));
            occupiedTablesDiv.appendChild(mesaDiv);
        } else {
            mesaDiv.appendChild(document.createTextNode(` Mesa ${mesa.numero}`));
            availableTablesDiv.appendChild(mesaDiv);
        }
    });
}

reserveButton.onclick = function () {
    const nombre = customerNameInput.value.trim();
    const numeroMesa = parseInt(tableNumberInput.value);

    if (!nombre) {
        alert("Por favor, ingrese el nombre del cliente.");
        return;
    }
    if (isNaN(numeroMesa) || numeroMesa < 1 || numeroMesa > TOTAL_MESAS) {
        alert("Número de mesa inválido.");
        return;
    }

    const mesa = mesas.find(m => m.numero === numeroMesa);
    if (mesa.ocupada) {
        alert("La mesa ya está ocupada.");
        return;
    }

    mesa.ocupada = true;
    mesa.cliente = nombre;
    mostrarMesas();
    customerNameInput.value = '';
    tableNumberInput.value = '';
};

reportButton.onclick = function () {
    let reporte = "Reporte de Reservas:\n";
    mesas.forEach(mesa => {
        if (mesa.ocupada) {
            reporte += `Mesa ${mesa.numero}: Ocupada por ${mesa.cliente}\n`;
        } else {
            reporte += `Mesa ${mesa.numero}: Disponible\n`;
        }
    });
    reportOutput.textContent = reporte;
};

mostrarMesas();

const reportWithDateButton = document.getElementById('reportWithDateButton');
const reportDateInput = document.getElementById('reportDate');
const reportHourInput = document.getElementById('reportHour'); // Nuevo input de hora
const reportWithDateOutput = document.getElementById('reportWithDateOutput');

reportWithDateButton.onclick = function () {
    const fecha = reportDateInput.value;
    const hora = reportHourInput.value;
    if (!fecha) {
        alert("Por favor, seleccione una fecha.");
        return;
    }
    if (!hora) {
        alert("Por favor, seleccione una hora.");
        return;
    }
    let reporte = `Reporte de Reservas (${fecha} ${hora}):\n`;
    mesas.forEach(mesa => {
        if (mesa.ocupada) {
            reporte += `Mesa ${mesa.numero}: Ocupada por ${mesa.cliente}\n`;
        } else {
            reporte += `Mesa ${mesa.numero}: Disponible\n`;
        }
    });
    reportWithDateOutput.textContent = reporte;
}