import Cl_mPersona from "./Cl_mPersona.js";
export type tAtencion = "PROCEDIMIENTO" | "CONSULTA" | "CONTROL";
export default class Cl_mPaciente extends Cl_mPersona {
    private _atencion: tAtencion = "PROCEDIMIENTO";

    constructor({
        nombre,
        apellido,
        cedula,
        sexo,
        nacimiento,
        atencion
    }: {
        nombre: string;
        apellido: string;
        cedula: number;
        sexo: string;
        nacimiento: Date;
        atencion: tAtencion;
    }) {
        super({ nombre, apellido, cedula, sexo, nacimiento });
        this.atencion = atencion;
    }
    set atencion(a: tAtencion) {
        this._atencion = a;
    }
    get atencion(): tAtencion {
        return this._atencion;
    }

    costoBase(): number {
        switch (this.atencion) {
            case "PROCEDIMIENTO": return 30;
            case "CONSULTA": return 10;
            case "CONTROL": return 0;
            default: return 0;
        }
    }
    descuento(): number {
        if(this.sexo === "F" && this.edad() >= 25 && this.edad() <= 50) {
            return this.costoBase() * 0.4;
        }
        else return 0;
    }
    costo(): number {
        return this.costoBase() - this.descuento();
    }
}