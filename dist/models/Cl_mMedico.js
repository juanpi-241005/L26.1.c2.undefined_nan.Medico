export default class Cl_mMedico {
    cntPacientes = 0;
    acCostoBase = 0;
    acCosto = 0;
    acDescuento = 0;
    cntProcedimiento = 0;
    cntConsulta = 0;
    cntControl = 0;
    cntConDescuento = 0;
    cntSinDescuento = 0;
    procesarPaciente(paciente) {
        this.cntPacientes++;
        this.acCostoBase += paciente.costoBase();
        this.acDescuento += paciente.descuento();
        this.acCosto += paciente.costo();
        switch (paciente.atencion) {
            case "PROCEDIMIENTO":
                this.cntProcedimiento++;
                break;
            case "CONSULTA":
                this.cntConsulta++;
                break;
            case "CONTROL":
                this.cntControl++;
                break;
        }
        if (paciente.descuento() > 0)
            this.cntConDescuento++;
        else
            this.cntSinDescuento++;
    }
    // REPORTES
    totalPacientes() {
        return this.cntPacientes;
    }
    totalIngresosSinDesc() {
        return this.acCostoBase;
    }
    totalIngresosConDescuento() {
        return this.acCosto;
    }
    totalDescuentos() {
        return this.acDescuento;
    }
    porcProcedimiento() {
        if (this.cntPacientes === 0)
            return 0;
        return (this.cntProcedimiento / this.cntPacientes) * 100;
    }
    porcConsulta() {
        if (this.cntPacientes === 0)
            return 0;
        return (this.cntConsulta / this.cntPacientes) * 100;
    }
    porcControl() {
        if (this.cntPacientes === 0)
            return 0;
        return (this.cntControl / this.cntPacientes) * 100;
    }
    porcConDescuento() {
        if (this.cntPacientes === 0)
            return 0;
        return (this.cntConDescuento / this.cntPacientes) * 100;
    }
    porcSinDescuento() {
        if (this.cntPacientes === 0)
            return 0;
        return (this.cntSinDescuento / this.cntPacientes) * 100;
    }
}
//# sourceMappingURL=Cl_mMedico.js.map