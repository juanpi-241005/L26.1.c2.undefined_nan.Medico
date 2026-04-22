export default class Cl_mPersona {
    private _nombre: string = "";
    private _apellido: string = "";
    private _cedula: number = 0;
    private _sexo: string = "";
    private _nacimiento: Date = new Date();

    constructor({
        nombre,
        apellido,
        cedula,
        sexo,
        nacimiento
    }: {
        nombre: string;
        apellido: string;
        cedula: number;
        sexo: string;
        nacimiento: Date;
    }) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.cedula = cedula;
        this.sexo = sexo;
        this.nacimiento = nacimiento;
    }

    set nombre(n: string) {
        this._nombre = n;
    }
    get nombre(): string {
        return this._nombre;
    }
    set apellido(a:string) {
        this._apellido = a;
    }
    get apellido(): string {
        return this._apellido;
    }
    set cedula(c:number) {
        this._cedula = +c;
    }
    get cedula(): number {
        return this._cedula;
    }
    set sexo(s:string) {
        this._sexo = s;
    }
    get sexo(): string {
        return this._sexo;
    }
    set nacimiento(n:Date) {
        this._nacimiento = n;
    }
    get nacimiento(): Date {
        return this._nacimiento;
    }

    edad(): number {
        const hoy = new Date();
        let edad = hoy.getFullYear() - this.nacimiento.getFullYear();
        const diferenciameses = hoy.getMonth() - this.nacimiento.getMonth();
        if(diferenciameses < 0 || (diferenciameses === 0 && hoy.getDate() < this.nacimiento.getDate())) {
            edad--;
        }
        return edad;
    }
}