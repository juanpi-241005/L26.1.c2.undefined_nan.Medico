import Cl_mPaciente from "./Cl_mPaciente.js";
export default class Cl_mMedico {
    private cntPacientes: number = 0;
    private acCostoBase: number = 0;
    private acCosto: number = 0;
    private acDescuento: number = 0;
    private cntProcedimiento: number = 0;
    private cntConsulta: number = 0;
    private cntControl: number = 0;
    private cntConDescuento: number = 0;
    private cntSinDescuento: number = 0;

    procesarPaciente(paciente: Cl_mPaciente): void {
        this.cntPacientes++;
        this.acCostoBase += paciente.costoBase();
        this.acDescuento += paciente.descuento();
        this.acCosto += paciente.costo();
        switch (paciente.atencion) {
            case "PROCEDIMIENTO": this.cntProcedimiento++; break;
            case "CONSULTA": this.cntConsulta++; break;
            case "CONTROL": this.cntControl++; break;
        }
        if(paciente.descuento() > 0) 
            this.cntConDescuento++;
        else
            this.cntSinDescuento++;
    }
    // REPORTES
    totalPacientes(): number {
        return this.cntPacientes;
    }
    totalIngresosSinDesc(): number {
        return this.acCostoBase;
    }

    totalIngresosConDescuento(): number {
        return this.acCosto;
    }
    totalDescuentos(): number {
        return this.acDescuento;
    }
    porcProcedimiento(): number {
        if(this.cntPacientes === 0) return 0;
        return (this.cntProcedimiento / this.cntPacientes) * 100;
    }
    porcConsulta(): number {
        if(this.cntPacientes === 0) return 0;
        return (this.cntConsulta / this.cntPacientes) * 100;
    }
    porcControl(): number {
        if(this.cntPacientes === 0) return 0;
        return (this.cntControl / this.cntPacientes) * 100;
    }
    porcConDescuento(): number {
        if(this.cntPacientes === 0) return 0;
        return (this.cntConDescuento / this.cntPacientes) * 100;
    }
    porcSinDescuento(): number {
        if(this.cntPacientes === 0) return 0;
        return (this.cntSinDescuento / this.cntPacientes) * 100;
    }
}