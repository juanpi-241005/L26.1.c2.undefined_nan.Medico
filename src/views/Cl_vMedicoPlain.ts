export default class cl_vMedicoPlain {
    private btNuevoPaciente: HTMLButtonElement;
    private vista: HTMLElement | null;
    private lblTotalPacientes: HTMLElement;
    private lblTotalIngresosSinDesc: HTMLElement;
    private lblTotalIngresosConDescuento: HTMLElement;
    private lblTotalDescuentos: HTMLElement;
    private lblPorcProcedimiento: HTMLElement;
    private lblPorcConsulta: HTMLElement;
    private lblPorcControl: HTMLElement;
    private lblPorcConDescuento: HTMLElement;
    private lblPorcSinDescuento: HTMLElement;

    constructor() {
        this.vista = document.getElementById("body");
        this.btNuevoPaciente = document.getElementById(
            "body_btNuevoPaciente"
        ) as HTMLButtonElement;
        this.lblTotalPacientes = document.getElementById(
            "body_lblTotalPacientes"
        ) as HTMLElement;
        this.lblTotalIngresosSinDesc = document.getElementById(
            "body_lblTotalIngresosSinDesc"
        ) as HTMLElement;
        this.lblTotalIngresosConDescuento = document.getElementById(
            "body_lblTotalIngresosConDescuento"
        ) as HTMLElement;
        this.lblTotalDescuentos = document.getElementById(
            "body_lblTotalDescuentos"
        ) as HTMLElement;
        this.lblPorcProcedimiento = document.getElementById(
            "body_lblPorcProcedimiento"
        ) as HTMLElement;
        this.lblPorcConsulta = document.getElementById(
            "body_lblPorcConsulta"
        ) as HTMLElement;
        this.lblPorcControl = document.getElementById(
            "body_lblPorcControl"
        ) as HTMLElement;
        this.lblPorcConDescuento = document.getElementById(
            "body_lblPorcConDescuento"
        ) as HTMLElement;
        this.lblPorcSinDescuento = document.getElementById(
            "body_lblPorcSinDescuento"
        ) as HTMLElement;
    }

    onNuevoPaciente(callback: () => void): void {
        this.btNuevoPaciente.onclick = callback;
    }
    reportar({
        totalPacientes,
        totalIngresosSinDesc,
        totalIngresosConDescuento,
        totalDescuentos,
        porcProcedimiento,
        porcConsulta,
        porcControl,
        porcConDescuento,
        porcSinDescuento
    }: {
        totalPacientes: number;
        totalIngresosSinDesc: number;
        totalIngresosConDescuento: number;
        totalDescuentos: number;
        porcProcedimiento: number;
        porcConsulta: number;
        porcControl: number;
        porcConDescuento: number;
        porcSinDescuento: number;
    }): void {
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
    mostrar(): void {
        if(this.vista === null) return;
        this.vista.hidden = false;
    }
    ocultar(): void {
        if(this.vista === null) return;
        this.vista.hidden = true;
    }
}