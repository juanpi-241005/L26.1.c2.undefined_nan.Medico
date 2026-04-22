export default class cl_vMedicoPlain {
    btNuevoPaciente;
    vista;
    lblTotalPacientes;
    lblTotalIngresosSinDesc;
    lblTotalIngresosConDescuento;
    lblTotalDescuentos;
    lblPorcProcedimiento;
    lblPorcConsulta;
    lblPorcControl;
    lblPorcConDescuento;
    lblPorcSinDescuento;
    constructor() {
        this.vista = document.getElementById("body");
        this.btNuevoPaciente = document.getElementById("body_btNuevoPaciente");
        this.lblTotalPacientes = document.getElementById("body_lblTotalPacientes");
        this.lblTotalIngresosSinDesc = document.getElementById("body_lblTotalIngresosSinDesc");
        this.lblTotalIngresosConDescuento = document.getElementById("body_lblTotalIngresosConDescuento");
        this.lblTotalDescuentos = document.getElementById("body_lblTotalDescuentos");
        this.lblPorcProcedimiento = document.getElementById("body_lblPorcProcedimiento");
        this.lblPorcConsulta = document.getElementById("body_lblPorcConsulta");
        this.lblPorcControl = document.getElementById("body_lblPorcControl");
        this.lblPorcConDescuento = document.getElementById("body_lblPorcConDescuento");
        this.lblPorcSinDescuento = document.getElementById("body_lblPorcSinDescuento");
    }
    onNuevoPaciente(callback) {
        this.btNuevoPaciente.onclick = callback;
    }
    reportar({ totalPacientes, totalIngresosSinDesc, totalIngresosConDescuento, totalDescuentos, porcProcedimiento, porcConsulta, porcControl, porcConDescuento, porcSinDescuento }) {
        this.lblTotalPacientes.innerHTML = totalPacientes.toString();
        this.lblTotalIngresosSinDesc.innerHTML = "$" + totalIngresosSinDesc.toString();
        this.lblTotalIngresosConDescuento.innerHTML = "$" + totalIngresosConDescuento.toString();
        this.lblTotalDescuentos.innerHTML = "$" + totalDescuentos.toFixed(2);
        this.lblPorcProcedimiento.innerHTML = porcProcedimiento.toFixed(2) + "%";
        this.lblPorcConsulta.innerHTML = porcConsulta.toFixed(2) + "%";
        this.lblPorcControl.innerHTML = porcControl.toFixed(2) + "%";
        this.lblPorcConDescuento.innerHTML = porcConDescuento.toFixed(2) + "%";
        this.lblPorcSinDescuento.innerHTML = porcSinDescuento.toFixed(2) + "%";
    }
    mostrar() {
        if (this.vista === null)
            return;
        this.vista.hidden = false;
    }
    ocultar() {
        if (this.vista === null)
            return;
        this.vista.hidden = true;
    }
}
//# sourceMappingURL=Cl_vMedicoPlain.js.map