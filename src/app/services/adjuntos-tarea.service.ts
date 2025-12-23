import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AppConfig } from '../../app-config';
import { AdjuntoTarea } from './../../model/adjunto-tarea';

@Injectable({
  providedIn: 'root'
})
export class AdjuntosTareaService {

	constructor(private http: HttpClient) {}

	obtenerAdjuntosDeTarea(idTarea: string): Promise<AdjuntoTarea[]> {
        return new Promise((resolve, reject) =>
            this.http.get<AdjuntoTarea[]>(AppConfig.API_URL + 'adjunto-tarea/' + idTarea, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body))
                .catch(r => reject(r)));
	}
	
	crearAdjuntos(adjuntos: any, idTarea: string, idUsuario: number): Promise<any> {
		return new Promise((resolve, reject) =>
            this.http.post<any>(AppConfig.API_URL + 'adjunto-tarea/' + idTarea + '/' + idUsuario, adjuntos, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body))
                .catch(r => reject(r)));
	}
	
	eliminarAdjunto(idAdjunto: string): Promise<any> {
		return new Promise((resolve, reject) =>
            this.http.delete(AppConfig.API_URL + 'adjunto-tarea/' + idAdjunto, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r))
                .catch(r => reject(r)));
	}
}
