import { tAtencion } from "../models/Cl_mPaciente.js";
export interface I_vPaciente {
    get nombre(): string;
    get apellido(): string;
    get cedula(): number;
    get sexo(): string;
    get nacimiento(): string;
    get atencion(): tAtencion;
    mostrar(): void;
    ocultar(): void;
    onAceptar(callback: () => void): void;
    onCancelar(callback: () => void): void;
}