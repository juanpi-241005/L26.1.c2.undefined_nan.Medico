export default class Cl_vPacientePlain {
    inNombre;
    inApellido;
    inCedula;
    inSexo;
    inNacimiento;
    inAtencion;
    btAceptar;
    btCancelar;
    vista;
    constructor() {
        this.vista = document.getElementById("paciente");
        this.inNombre = document.getElementById("paciente_inNombre");
        this.inApellido = document.getElementById("paciente_inApellido");
        this.inCedula = document.getElementById("paciente_inCedula");
        this.inSexo = document.getElementById("paciente_inSexo");
        this.inNacimiento = document.getElementById("paciente_inNacimiento");
        this.inAtencion = document.getElementById("paciente_inAtencion");
        this.btAceptar = document.getElementById("paciente_btAceptar");
        this.btCancelar = document.getElementById("paciente_btCancelar");
    }
    get nombre() {
        return this.inNombre.value;
    }
    get apellido() {
        return this.inApellido.value;
    }
    get cedula() {
        return +this.inCedula.value;
    }
    get sexo() {
        return this.inSexo.value;
    }
    get nacimiento() {
        return this.inNacimiento.value;
    }
    get atencion() {
        return this.inAtencion.value.trim();
    }
    onAceptar(callback) {
        this.btAceptar.onclick = callback;
    }
    onCancelar(callback) {
        this.btCancelar.onclick = callback;
    }
    mostrar() {
        this.inNombre.value = "";
        this.inApellido.value = "";
        this.inCedula.value = "";
        this.inSexo.value = "";
        this.inNacimiento.value = "";
        this.inAtencion.value = "PROCEDIMIENTO";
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
//# sourceMappingURL=Cl_vPacientePlain.js.map