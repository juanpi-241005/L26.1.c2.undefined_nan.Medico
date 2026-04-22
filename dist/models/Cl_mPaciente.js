import Cl_mPersona from "./Cl_mPersona.js";
export default class Cl_mPaciente extends Cl_mPersona {
    _atencion = "PROCEDIMIENTO";
    constructor({ nombre, apellido, cedula, sexo, nacimiento, atencion }) {
        super({ nombre, apellido, cedula, sexo, nacimiento });
        this.atencion = atencion;
    }
    set atencion(a) {
        this._atencion = a;
    }
    get atencion() {
        return this._atencion;
    }
    costoBase() {
        switch (this.atencion) {
            case "PROCEDIMIENTO": return 30;
            case "CONSULTA": return 10;
            case "CONTROL": return 0;
            default: return 0;
        }
    }
    descuento() {
        if (this.sexo === "F" && this.edad() >= 25 && this.edad() <= 50) {
            return this.costoBase() * 0.4;
        }
        else
            return 0;
    }
    costo() {
        return this.costoBase() - this.descuento();
    }
}
//# sourceMappingURL=Cl_mPaciente.js.map