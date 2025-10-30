class Empleado {
    constructor(cc, nombresyApellidos, direccion, email, telefono, sueldoBase, tipoEmpleado, tipoBonificacion) {
        this.cc = cc;
        this.nombresyApellidos = nombresyApellidos;
        this.direccion = direccion;
        this.email = email;
        this.telefono = telefono;
        this.sueldoBase = parseFloat(sueldoBase);
        this.tipoEmpleado = tipoEmpleado;
        this.tipoBonificacion = tipoBonificacion;
        this.sueldoTotal = this.calcularSueldoTotal();
    }

    calcularSueldoTotal() {
        let adicion = 0;
        switch (this.tipoBonificacion) {
            case 'A':
                adicion = 200000;
                break;
            case 'B':
                adicion = 150000;
                break;
            case 'C':
                adicion = 100000;
                break;
            case 'D':
                adicion = 50000;
                break;
        }
        return this.sueldoBase + adicion;
    }
}

// Variable para almacenar los empleados
let empleados = JSON.parse(localStorage.getItem('empleados')) || [];

function agregarEmpleado() {
    // Obtener valores del formulario
    const cc = document.getElementById("cc").value;
    const nombresyApellidos = document.getElementById("nombresyApellidos").value;
    const direccion = document.getElementById("direccion").value;
    const email = document.getElementById("email").value;
    const telefono = document.getElementById("telefono").value;
    const sueldoBase = document.getElementById("sueldoBase").value;
    const tipoEmpleado = document.getElementById("tipoEmpleado").value;
    const tipoBonificacion = document.getElementById("tipoBonificacion").value;

    // Validar campos requeridos
    if (!cc || !nombresyApellidos || !direccion || !email || !telefono || !sueldoBase) {
        alert("Por favor complete todos los campos");
        return;
    }

    try {
        // Crear nuevo empleado
        const empleado = new Empleado(cc, nombresyApellidos, direccion, email, telefono, sueldoBase, tipoEmpleado, tipoBonificacion);
        
        // Agregar a la lista de empleados
        empleados.push(empleado);
        
        // Guardar en localStorage
        localStorage.setItem('empleados', JSON.stringify(empleados));

        // Actualizar tabla
        actualizarTablaEmpleados();
        
        // Limpiar formulario
        document.getElementById("formEmpleado").reset();
        
        // Ocultar formulario
        document.getElementById("divAgregarEmpleado").style.display = "none";

        alert("Empleado agregado exitosamente");
        
    } catch (error) {
        console.error("Error al agregar empleado:", error);
        alert("Error al agregar empleado");
    }
}

function actualizarTablaEmpleados() {
    const tbody = document.querySelector("#tablaEmpleados tbody");
    tbody.innerHTML = '';

    empleados.forEach((empleado, index) => {
        const row = tbody.insertRow();
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${empleado.cc}</td>
            <td>${empleado.nombresyApellidos}</td>
            <td>${empleado.direccion}</td>
            <td>${empleado.email}</td>
            <td>${empleado.telefono}</td>
            <td>${empleado.sueldoBase}</td>
            <td>${empleado.tipoEmpleado}</td>
            <td>${empleado.tipoBonificacion}</td>
            <td>${empleado.sueldoTotal}</td>
        `;
    });

    // Actualizar total de la nómina
    actualizarTotalNomina();
}

function actualizarTotalNomina() {
    const totalNomina = empleados.reduce((total, empleado) => total + empleado.sueldoTotal, 0);
    
    let tfoot = document.querySelector("#tablaEmpleados tfoot");
    if (!tfoot) {
        tfoot = document.createElement('tfoot');
        document.querySelector("#tablaEmpleados").appendChild(tfoot);
    }
    
    tfoot.innerHTML = `
        <tr>
            <td colspan="9" style="text-align: right"><strong>Total Nómina:</strong></td>
            <td><strong>$ ${totalNomina.toLocaleString()}</strong></td>
        </tr>
    `;
}

// Inicializar la tabla al cargar la página
window.onload = function() {
    actualizarTablaEmpleados();
};

// Función para mostrar/ocultar el formulario
function crearEmpleado() {
    const divForm = document.getElementById("divAgregarEmpleado");
    divForm.style.display = divForm.style.display === "none" || divForm.style.display === "" ? "block" : "none";
}