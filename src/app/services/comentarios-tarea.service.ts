import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AppConfig } from '../../app-config';
import { Comentario } from './../../model/comentario';

@Injectable({
  providedIn: 'root'
})
export class ComentariosTareaService {

  constructor(private http: HttpClient) {}

	obtenerComentariosDeTarea(idTarea: string): Promise<Comentario[]> {
        return new Promise((resolve, reject) =>
            this.http.get<Comentario[]>(AppConfig.API_URL + 'comentario-tarea/' + idTarea, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body))
                .catch(r => reject(r)));
	}
	
	crearComentario(comentario: Comentario): Promise<Comentario> {
		let objComentario = {
            creador: comentario.creador,
            comentario: comentario.comentario,
            tarea: comentario.tarea
        }
		return new Promise((resolve, reject) =>
            this.http.post<Comentario>(AppConfig.API_URL + 'comentario-tarea', objComentario, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body))
                .catch(r => reject(r)));
	}
	
	actualizarComentario(comentario: Comentario): Promise<Comentario> {
		let objComentario = {
            creador: comentario.creador,
            comentario: comentario.comentario,
            tarea: comentario.tarea,
			id: comentario.id
        }
		return new Promise((resolve, reject) =>
            this.http.put<Comentario>(AppConfig.API_URL + 'comentario-tarea', objComentario, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body))
                .catch(r => reject(r)));
	}
	
	eliminarComentario(idComentario: string): Promise<any> {
		return new Promise((resolve, reject) =>
            this.http.delete(AppConfig.API_URL + 'comentario-tarea/' + idComentario, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r))
                .catch(r => reject(r)));
	}
}
