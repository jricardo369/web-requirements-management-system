import {Permiso} from './permiso';
import {Consultor} from './consultor';

export class Usuario {
    public id: number;
    public username: string;
    public password: string;
    public nombre: string;
    public permisos: Permiso[];
    public consultor: Consultor;
    public email: string;
    public passInicial: boolean;
    public foto: string;
}