import { Estatus } from './estatus';
import { Requerimiento } from './requerimiento';
import { Usuario } from './usuario';

export class CambioDeEstatus {
    public id: number;
    public fecha: Date;
    public estatus: Estatus;
    public requerimiento: Requerimiento;
    public usuario: Usuario;
}