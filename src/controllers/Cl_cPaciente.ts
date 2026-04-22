import { I_vPaciente } from "../interfaces/I_vPaciente.js";
import Cl_mPaciente from "../models/Cl_mPaciente.js";
export default class Cl_cPaciente {
    private vista: I_vPaciente;
    private callback!: (paciente: Cl_mPaciente | null) => void

    constructor(vista: I_vPaciente) {
        this.vista = vista;
        // El controlador se suscribe a los eventos de la interfaz
        this.vista.onAceptar(() => this.btAceptarOnClick());
        this.vista.onCancelar(() => this.btCancelarOnClick());
    }
    // Método para que la vista llame a este controlador
    cargarPaciente(callback: (paciente: Cl_mPaciente | null) => void): void {
        this.callback = callback;
        this.vista.mostrar();
    }
    private btCancelarOnClick(): void {
        this.callback(null);
        this.vista.ocultar();
    }
    private btAceptarOnClick(): void {
        this.callback(
            new Cl_mPaciente({
                nombre: this.vista.nombre,
                apellido: this.vista.apellido,
                cedula: this.vista.cedula,
                sexo: this.vista.sexo,
                nacimiento: new Date(this.vista.nacimiento + "T00:00:00"),
                atencion: this.vista.atencion,
            })
        );
        this.vista.ocultar();
    }
}