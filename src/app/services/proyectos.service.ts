import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Proyecto } from '../../model/proyecto';
import { AppConfig } from '../../app-config';

@Injectable()
export class ProyectosService {

	constructor(private http: HttpClient) {}

	obtenerProyectos(): Promise<Proyecto[]> {
        return new Promise((resolve, reject) =>
            this.http.get<Proyecto[]>(AppConfig.API_URL + 'proyectos', { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body))
                .catch(r => reject(r)));
	}
	
	obtenerProyecto(id: number): Promise<Proyecto> {
		return new Promise((resolve, reject) =>
            this.http.get<Proyecto>(AppConfig.API_URL + 'proyectos/' + id, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body))
                .catch(r => reject(r)));
	}
	
	crearProyecto(proyecto: Proyecto): Promise<Proyecto> {
		return new Promise((resolve, reject) =>
            this.http.post<Proyecto>(AppConfig.API_URL + 'proyectos', proyecto, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body))
                .catch(r => reject(r)));
	}
	
	actualizarProyecto(proyecto: Proyecto): Promise<Proyecto> {
		let id = proyecto.id;
		return new Promise((resolve, reject) =>
            this.http.put<Proyecto>(AppConfig.API_URL + 'proyectos/' + id, proyecto, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body))
                .catch(r => reject(r)));
	}
	
	eliminarProyecto(id: number): Promise<any> {
		return new Promise((resolve, reject) =>
            this.http.delete(AppConfig.API_URL + 'proyectos/' + id, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r))
                .catch(r => reject(r)));
	}

}