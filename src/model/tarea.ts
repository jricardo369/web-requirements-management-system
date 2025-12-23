import { Prioridad } from './prioridad';
import { EstatusTarea } from './estatus-tarea';
import { TipoTarea } from './tipo-tarea';
import { Consultor } from './consultor';
import { Requerimiento } from './requerimiento';
import { Usuario } from './usuario';

export class Tarea {
    idTarea: string = "";
    requerimiento: string = "";
    tipoTarea: TipoTarea = new TipoTarea();
    titulo: string = "";
    descripcion: string = "";
    responsables: number[] = [];
    prioridad: number = null;
    estatusTarea: EstatusTarea = new EstatusTarea();
    creador: number = null;
    fechaCreacion: string = "";
}
