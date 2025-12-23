import { Consultor } from './consultor';

export class CostoDeConsultorPK {
    requerimientoId: number = 0;
    consultorId: number = 0;
}

export class CostoDeConsultor {

    id: CostoDeConsultorPK;
    consultor: Consultor;

    recepcion: number = 0;
    recepcionTerminada: boolean = false;

    disenoTecnico: number = 0;
    disenoTecnicoTerminado: boolean = false;

    codificacion: number = 0;
    codificacionTerminada: boolean = false;

    peerReviewDelCodigo: number = 0;
    peerReviewDelCodigoTerminado: boolean = false;

    cambiosPorPeerReviewDelCodigo: number = 0;
    cambiosPorPeerReviewTerminados: boolean = false;

    especificacionTecnica: number = 0;
    especificacionTecnicaTerminada: boolean = false;

    pruebasDev: number = 0;
    pruebasDevTerminadas: boolean = false;

    pruebasQas: number = 0;
    pruebasQasTerminadas: boolean = false;

    cambiosPorPruebasQas: number = 0;
    cambiosPorPruebasQasTerminados: boolean = false;

    peerReviewDeEspecificacionTecnica: number = 0;
    peerReviewDeEspecificacionTecnicaTerminado: false

    get dtTerminado() { return this.disenoTecnicoTerminado; }
    set dtTerminado(v) { this.disenoTecnicoTerminado = v; }

    get dt() { return this.disenoTecnico; }
    set dt(v) { this.disenoTecnico = v; }

    static parseJsonArray(jsonArray: any[]) { return jsonArray.map(json => CostoDeConsultor.parseJson(json)); }

    static parseJson(json: any): CostoDeConsultor {
        let e = new CostoDeConsultor();
        for (let varname in json) e[varname] = json[varname];
        return e;
    }

    getHorasInvertidas(): number {
        let n = 0;
        n += this.recepcion;
        n += this.disenoTecnico;
        n += this.codificacion;
        n += this.peerReviewDelCodigo;
        n += this.cambiosPorPeerReviewDelCodigo;
        n += this.especificacionTecnica;
        n += this.pruebasDev;
        n += this.pruebasQas;
        n += this.cambiosPorPruebasQas;
        n += this.peerReviewDeEspecificacionTecnica;
        return n;
    }

}