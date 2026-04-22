import { tAtencion } from "../models/Cl_mPaciente.js";
import { I_vPaciente } from "../interfaces/I_vPaciente.js";
export default class Cl_vPacientePlain implements I_vPaciente {
    private inNombre: HTMLInputElement;
    private inApellido: HTMLInputElement;
    private inCedula: HTMLInputElement;
    private inSexo: HTMLInputElement;
    private inNacimiento: HTMLInputElement;
    private inAtencion: HTMLSelectElement;
    private btAceptar: HTMLButtonElement;
    private btCancelar: HTMLButtonElement;
    private vista: HTMLElement;

    constructor() {
        this.vista = document.getElementById(
            "paciente"
        ) as HTMLElement;
        this.inNombre = document.getElementById(
            "paciente_inNombre"
        ) as HTMLInputElement;
        this.inApellido = document.getElementById(
            "paciente_inApellido"
        ) as HTMLInputElement;
        this.inCedula = document.getElementById(
            "paciente_inCedula"
        ) as HTMLInputElement;
        this.inSexo = document.getElementById(
            "paciente_inSexo"
        ) as HTMLInputElement;
        this.inNacimiento = document.getElementById(
            "paciente_inNacimiento"
        ) as HTMLInputElement;
        this.inAtencion = document.getElementById(
            "paciente_inAtencion"
        ) as HTMLSelectElement;
        this.btAceptar = document.getElementById(
            "paciente_btAceptar"
        ) as HTMLButtonElement;
        this.btCancelar = document.getElementById(
            "paciente_btCancelar"
        ) as HTMLButtonElement;
    }

    get nombre(): string {
        return this.inNombre.value;
    }
    get apellido(): string {
        return this.inApellido.value;
    }
    get cedula(): number {
        return +this.inCedula.value;
    }
    get sexo(): string {
        return this.inSexo.value;
    }
    get nacimiento(): string {
        return this.inNacimiento.value;
    }
    get atencion(): tAtencion {
        return this.inAtencion.value.trim() as tAtencion;
    }

    onAceptar(callback: () => void): void {
        this.btAceptar.onclick = callback;
    }
    onCancelar(callback: () => void): void {
        this.btCancelar.onclick = callback;
    }
    mostrar(): void {
        this.inNombre.value = "";
        this.inApellido.value = "";
        this.inCedula.value = "";
        this.inSexo.value = "";
        this.inNacimiento.value = "";
        this.inAtencion.value = "PROCEDIMIENTO";
        if(this.vista === null) return;
        this.vista.hidden = false;
    }
    ocultar(): void {
        if(this.vista === null) return;
        this.vista.hidden = true;
    }
}