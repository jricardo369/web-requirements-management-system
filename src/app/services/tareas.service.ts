import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AppConfig } from '../../app-config';
import { Tarea } from './../../model/tarea';
import { Requerimiento } from './../../model/requerimiento';

@Injectable({
  	providedIn: 'root'
})
export class TareasService {

  	constructor(private http: HttpClient) {}

	obtenerTareas(): Promise<Tarea[]> {
        return new Promise((resolve, reject) =>
            this.http.get<Tarea[]>(AppConfig.API_URL + 'tarea', { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body as Tarea[]))
                .catch(r => reject(r)));
	}

    obtenerTareasPorRequerimiento(id: number): Promise<Tarea[]> {
		return new Promise((resolve, reject) =>
            this.http.get<Tarea[]>(AppConfig.API_URL + 'tarea/requerimiento/' + id, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body as Tarea[]))
                .catch(r => reject(r)));
	}
	
	obtenerTarea(id: string): Promise<Tarea> {
		return new Promise((resolve, reject) =>
            this.http.get<Tarea>(AppConfig.API_URL + 'tarea/' + id, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => {
                    // let objTarea = {
                    //     creador: r.body.creador,
                    //     descripcion: r.body.descripcion,
                    //     estatusTarea: r.body.estatusTarea,
                    //     fechaCreacion: r.body.fechaCreacion,
                    //     idTarea: r.body.idTarea,
                    //     prioridad: r.body.prioridad,
                    //     requerimiento: r.body.requerimiento,
                    //     responsable: [16],
                    //     tipoTarea: r.body.tipoTarea,
                    //     titulo: r.body.titulo
                    // }
                    resolve(r.body as Tarea)
                })
                .catch(r => reject(r)));
	}
	
	crearTarea(tarea: Tarea): Promise<Tarea> {
        let objTarea = {
            creador: tarea.creador,
            estatusTarea: tarea.estatusTarea,
            descripcion: tarea.descripcion,
            prioridad: tarea.prioridad,
            requerimiento: tarea.requerimiento,
            responsables: tarea.responsables,
            tipoTarea: tarea.tipoTarea,
            titulo: tarea.titulo
        }
        console.log(objTarea)
		return new Promise((resolve, reject) =>
            this.http.post<Tarea>(AppConfig.API_URL + 'tarea', objTarea, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body))
                .catch(r => reject(r)));
	}
	
	actualizarTarea(tarea: Tarea): Promise<Tarea> {
        let objTarea = {
            creador: tarea.creador,
            estatusTarea: tarea.estatusTarea,
            idTarea: tarea.idTarea,
            descripcion: tarea.descripcion,
            prioridad: tarea.prioridad,
            requerimiento: tarea.requerimiento,
            responsables: tarea.responsables,
            tipoTarea: tarea.tipoTarea,
            titulo: tarea.titulo
        }
		return new Promise((resolve, reject) =>
            this.http.put<Tarea>(AppConfig.API_URL + 'tarea', objTarea, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body))
                .catch(r => reject(r)));
	}
	
	eliminarTarea(id: string): Promise<any> {
		return new Promise((resolve, reject) =>
            this.http.delete(AppConfig.API_URL + 'tarea/' + id, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r))
                .catch(r => reject(r)));
	}
}
