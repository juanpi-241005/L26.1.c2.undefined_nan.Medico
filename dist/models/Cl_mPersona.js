export default class Cl_mPersona {
    _nombre = "";
    _apellido = "";
    _cedula = 0;
    _sexo = "";
    _nacimiento = new Date();
    constructor({ nombre, apellido, cedula, sexo, nacimiento }) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.cedula = cedula;
        this.sexo = sexo;
        this.nacimiento = nacimiento;
    }
    set nombre(n) {
        this._nombre = n;
    }
    get nombre() {
        return this._nombre;
    }
    set apellido(a) {
        this._apellido = a;
    }
    get apellido() {
        return this._apellido;
    }
    set cedula(c) {
        this._cedula = +c;
    }
    get cedula() {
        return this._cedula;
    }
    set sexo(s) {
        this._sexo = s;
    }
    get sexo() {
        return this._sexo;
    }
    set nacimiento(n) {
        this._nacimiento = n;
    }
    get nacimiento() {
        return this._nacimiento;
    }
    edad() {
        const hoy = new Date();
        let edad = hoy.getFullYear() - this.nacimiento.getFullYear();
        const diferenciameses = hoy.getMonth() - this.nacimiento.getMonth();
        if (diferenciameses < 0 || (diferenciameses === 0 && hoy.getDate() < this.nacimiento.getDate())) {
            edad--;
        }
        return edad;
    }
}
//# sourceMappingURL=Cl_mPersona.js.map