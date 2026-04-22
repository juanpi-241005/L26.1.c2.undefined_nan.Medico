import Cl_mPaciente from "../models/Cl_mPaciente.js";
export default class Cl_cPaciente {
    vista;
    callback;
    constructor(vista) {
        this.vista = vista;
        // El controlador se suscribe a los eventos de la interfaz
        this.vista.onAceptar(() => this.btAceptarOnClick());
        this.vista.onCancelar(() => this.btCancelarOnClick());
    }
    // Método para que la vista llame a este controlador
    cargarPaciente(callback) {
        this.callback = callback;
        this.vista.mostrar();
    }
    btCancelarOnClick() {
        this.callback(null);
        this.vista.ocultar();
    }
    btAceptarOnClick() {
        this.callback(new Cl_mPaciente({
            nombre: this.vista.nombre,
            apellido: this.vista.apellido,
            cedula: this.vista.cedula,
            sexo: this.vista.sexo,
            nacimiento: new Date(this.vista.nacimiento + "T00:00:00"),
            atencion: this.vista.atencion,
        }));
        this.vista.ocultar();
    }
}
//# sourceMappingURL=Cl_cPaciente.js.map