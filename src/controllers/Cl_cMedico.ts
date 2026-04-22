/** -MÉDICO: Gestión de atención médica
   -> Se registran los datos del paciente
   -> Se conoce además de cada uno:
       + Tipo de atención: 1-Procedimiento, 2-Consulta, 3-Control
	   + Costos: $30, $10, $0 respectivamente
	   + Si es mujer joven (25-50 años), sólo paga el 60%
   -> Reportar totales varios
   -> Repotar porcentajes por atención
   -> Repotar porcentajes por descuento

   - Se tiene la clase base Persona, con los siguientes datos:
   -> Nombre
   -> Apellido
   -> Cédula
   -> Sexo (M-F)
   -> Fecha de nacimiento (aaaa-mm-dd)
*/

import Cl_mMedico from "../models/Cl_mMedico.js";
import Cl_cPaciente from "./Cl_cPaciente.js";
import { I_vMedico } from "../interfaces/I_vMedico.js";

export default class Cl_cMedico {
    private mMedico: Cl_mMedico = new Cl_mMedico();
    private vMedico: I_vMedico;
    private cPaciente: Cl_cPaciente;

    constructor(vistaMedico: I_vMedico, controladorPaciente: Cl_cPaciente) {
        this.vMedico = vistaMedico;
        this.cPaciente = controladorPaciente;
        this.vMedico.onNuevoPaciente(() => this.nuevoPaciente());
    }

    private nuevoPaciente(): void {
        this.cPaciente.cargarPaciente((paciente) => {
            if (paciente!== null) {
                this.mMedico.procesarPaciente(paciente);
                this.vMedico.reportar({
                    totalPacientes: this.mMedico.totalPacientes(),
                    totalIngresosSinDesc: this.mMedico.totalIngresosSinDesc(),
                    totalIngresosConDescuento: this.mMedico.totalIngresosConDescuento(),
                    totalDescuentos: this.mMedico.totalDescuentos(),
                    porcProcedimiento: this.mMedico.porcProcedimiento(),
                    porcConsulta: this.mMedico.porcConsulta(),
                    porcControl: this.mMedico.porcControl(),
                    porcConDescuento: this.mMedico.porcConDescuento(),
                    porcSinDescuento: this.mMedico.porcSinDescuento(),
                });
            }
        });
    }
}