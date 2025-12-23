export class Estimacion {

    public idRequerimiento: number;

    public recepcion: number;
    public disenoTecnico: number;
    public codificacion: number;
    public peerReviewDelCodigo: number;
    public cambiosPeerReviewDelCodigo: number;
    public especificacionTecnica: number;
    public peerReviewDeEspecificacionTecnica: number;
    public pruebasDev: number;
    public pruebasQas: number;
    public cambiosPorPruebasQas: number;

    static parseJson(json: any): Estimacion {
        let e = new Estimacion();
        e.idRequerimiento = json.idRequerimiento;
        e.recepcion = json.recepcion;
        e.disenoTecnico = json.disenoTecnico;
        e.codificacion = json.codificacion;
        e.peerReviewDelCodigo = json.peerReviewDelCodigo;
        e.cambiosPeerReviewDelCodigo = json.cambiosPeerReviewDelCodigo;
        e.especificacionTecnica = json.especificacionTecnica;
        e.peerReviewDeEspecificacionTecnica = json.peerReviewDeEspecificacionTecnica;
        e.pruebasDev = json.pruebasDev;
        e.pruebasQas = json.pruebasQas;
        e.cambiosPorPruebasQas = json.cambiosPorPruebasQas;
        return e;
    }

    get dt(): number { return this.disenoTecnico; }
    set dt(e: number) { this.disenoTecnico = e };

    get horas(): number {
        return this.recepcion +
            this.disenoTecnico +
            this.codificacion +
            this.peerReviewDelCodigo +
            this.cambiosPeerReviewDelCodigo +
            this.especificacionTecnica +
            this.peerReviewDeEspecificacionTecnica +
            this.pruebasDev +
            this.pruebasQas +
            this.cambiosPorPruebasQas;
    }

}