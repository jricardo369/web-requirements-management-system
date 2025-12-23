import { Ricefw } from './ricefw';
import { Proyecto } from './proyecto';
import { Estatus } from './estatus';
import { EstatusLider } from './estatus-lider';
import { CambioDeEstatus } from './cambio-de-estatus';
import { Consultor } from './consultor';
import { Funcional } from './funcional';
import { Estimacion } from './estimacion';
import { CostoDeConsultor } from './costo-de-consultor';

export class Requerimiento {

    public id: number;
    public idRequerimiento: string;
    public idProyecto: string;
    public descripcion: string;
    public ricefw: Ricefw;
    public proyecto: Proyecto;
    public fechaInicio: Date;
    public fechaFin: Date;
    public estimadoEnHoras: number;
    public estatus: Estatus;
    public estatusLider: EstatusLider;
    public bitacoraDeCambiosDeEstatus: CambioDeEstatus[];
    public costoPorHora: number;
    public consultores: Consultor[];
    public funcional: Funcional;
    public estimacion: Estimacion;
    public costosDeConsultores: CostoDeConsultor[];
    public fechaDeTerminacionReal: Date;

    public tareas: number = 0;

    static parseJsonArray(json: any[]): Requerimiento[] {
        return json.map(e => Requerimiento.parseJson(e));
    }

    static parseJson(json: any): Requerimiento {

        let e = new Requerimiento();
        e.id = json.id;
        e.idRequerimiento = json.idRequerimiento;
        e.idProyecto = json.idProyecto;
        e.descripcion = json.descripcion;
        e.ricefw = json.ricefw;
        e.proyecto = json.proyecto;
        e.fechaInicio = json.fechaInicio;
        e.fechaFin = json.fechaFin;
        e.estimadoEnHoras = json.estimadoEnHoras;
        e.estatus = json.estatus;
        e.estatusLider = json.estatusLider;
        e.bitacoraDeCambiosDeEstatus = json.bitacoraDeCambiosDeEstatus;
        e.costoPorHora = json.costoPorHora;
        e.consultores = json.consultores;
        e.funcional = json.funcional;
        if (json.estimacion) e.estimacion = Estimacion.parseJson(json.estimacion);
        e.fechaDeTerminacionReal = json.fechaDeTerminacionReal;

        e.costosDeConsultores = [];
        if (json.costosDeConsultores) {
            for (let i = 0; i < json.costosDeConsultores.length; i++)
                e.costosDeConsultores.push(CostoDeConsultor.parseJson(json.costosDeConsultores[i]));
        }

        e.tareas = json.tareas;
        return e;
    }

    obtenerHorasTranscurridas(): number {
        return Requerimiento.horasTranscurridas(this.fechaInicio, this.fechaDeTerminacionReal);
    }

    static horasTranscurridas(from: Date, to: Date): number {

        let horas = 0;

        console.log("------------------- 0");
        console.log(from);
        console.log("------------------- 0");

        if (typeof (from) == 'string') from = new Date(from + " 00:00:00 -0600");
        if (typeof (to) == 'string') to = new Date(to + " 00:00:00 -0600");

        let hour = 60 * 60 * 1000;
        let day = hour * 24;

        // let days = toHours / 8;
        // let to = new Date(from.getTime() + days * day);
        if (to) {
            to = new Date(to.getTime() + day);
            if (new Date() < to) to = new Date();
        } else {
            to = new Date();
        }

        console.log("------------------- 1");
        for (let t = from; t <= to; t = new Date(t.getTime() + hour)) {
            if (t.getDay() >= 6) continue;
            if (t.getHours() < 9) continue;
            if (t.getHours() >= 14 && t.getHours() < 16) continue;
            if (t.getHours() >= 19) continue;
            console.log(t);
            horas++;
        }
        console.log("------------------- 2");

        console.log("------------------- 3");
        console.log(from);
        console.log(to);
        console.log("------------------- 4");
        console.log(horas);
        console.log("------------------- 5");

        return horas;
    }
}