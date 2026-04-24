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
import Cl_mPaciente from "../models/Cl_mPaciente.js";

export default class Cl_cMedico {
    private mMedico: Cl_mMedico = new Cl_mMedico();
    private vMedico: I_vMedico;
    private cPaciente: Cl_cPaciente;

    constructor(vistaMedico: I_vMedico, controladorPaciente: Cl_cPaciente) {
        this.vMedico = vistaMedico;
        this.cPaciente = controladorPaciente;
        this.vMedico.onNuevoPaciente(() => this.nuevoPaciente());
        //Ejecutamos la carga de datos al iniciar el programa
        this.cargarDatosDePrueba();
    }

    private cargarDatosDePrueba(): void {
        const paciente1 = new Cl_mPaciente({
            nombre: "Carlos",
            apellido: "Mendez",
            cedula: 25111222,
            sexo: "M",
            nacimiento: new Date("1996-05-10T00:00:00"),
            atencion: "PROCEDIMIENTO"
        });
        const paciente2 = new Cl_mPaciente({
            nombre: "Ana",
            apellido: "Rojas",
            cedula: 26333444,
            sexo: "F",
            nacimiento: new Date("1998-08-20T00:00:00"),
            atencion: "PROCEDIMIENTO"
        });
        const paciente3 = new Cl_mPaciente({
            nombre: "Lucía",
            apellido: "Pérez",
            cedula: 30555666,
            sexo: "F",
            nacimiento: new Date("2006-02-15T00:00:00"),
            atencion: "CONSULTA"
        });
        const paciente4 = new Cl_mPaciente({
            nombre: "María",
            apellido: "Gómez",
            cedula: 15777888,
            sexo: "F",
            nacimiento: new Date("1981-11-30T00:00:00"),
            atencion: "CONSULTA"
        });
        const paciente5 = new Cl_mPaciente({
            nombre: "José",
            apellido: "Vargas",
            cedula: 10999000,
            sexo: "M",
            nacimiento: new Date("1966-01-05T00:00:00"),
            atencion: "CONTROL"
        });
        const paciente6 = new Cl_mPaciente({
            nombre: "Elena",
            apellido: "Silva",
            cedula: 12111333,
            sexo: "F",
            nacimiento: new Date("1971-07-12T00:00:00"),
            atencion: "PROCEDIMIENTO"
        });

        this.mMedico.procesarPaciente(paciente1);
        this.mMedico.procesarPaciente(paciente2);
        this.mMedico.procesarPaciente(paciente3);
        this.mMedico.procesarPaciente(paciente4);
        this.mMedico.procesarPaciente(paciente5);
        this.mMedico.procesarPaciente(paciente6);

        this.actualizarPantalla();
    }
    private actualizarPantalla(): void {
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
    private nuevoPaciente(): void {
        this.cPaciente.cargarPaciente((paciente) => {
            if (paciente!== null) {
                this.actualizarPantalla();
            }
        });
    }
}