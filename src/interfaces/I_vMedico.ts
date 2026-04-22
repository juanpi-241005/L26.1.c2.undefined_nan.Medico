import Cl_mMedico from "../models/Cl_mMedico.js";
import Cl_mPaciente from "../models/Cl_mPaciente.js";

export interface I_vMedico {
    onNuevoPaciente(callback: () => void): void;
    reportar(data: {
        totalPacientes: number;
        totalIngresosSinDesc: number;
        totalIngresosConDescuento: number;
        totalDescuentos: number;
        porcProcedimiento: number;
        porcConsulta: number;
        porcControl: number;
        porcConDescuento: number;
        porcSinDescuento: number;
    }): void;
}