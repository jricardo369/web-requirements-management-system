import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';



import { Configuracion } from '../../model/configuracion';
import { AppConfig } from '../../app-config';

@Injectable()
export class ConfiguracionesService {

	constructor(private http: HttpClient) {}

	obtenerConfiguraciones(): Promise<Configuracion[]> {
        return new Promise((resolve, reject) =>
            this.http.get<Configuracion[]>(AppConfig.API_URL + 'configuraciones', { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body))
                .catch(r => reject(r)));
	}
	
	obtenerConfiguracion(id: string): Promise<Configuracion> {
		return new Promise((resolve, reject) =>
            this.http.get<Configuracion>(AppConfig.API_URL + 'configuraciones/' + id, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body))
                .catch(r => reject(r)));
	}
	
	crearConfiguracion(configuracion: Configuracion): Promise<Configuracion> {
		return new Promise((resolve, reject) =>
            this.http.post<Configuracion>(AppConfig.API_URL + 'configuraciones', configuracion, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body))
                .catch(r => reject(r)));
	}
	
	actualizarConfiguracion(configuracion: Configuracion): Promise<Configuracion> {
		let id = configuracion.id;
		return new Promise((resolve, reject) =>
            this.http.put<Configuracion>(AppConfig.API_URL + 'configuraciones/' + id, configuracion, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body))
                .catch(r => reject(r)));
	}
	
	eliminarConfiguracion(id: string): Promise<any> {
		return new Promise((resolve, reject) =>
            this.http.delete(AppConfig.API_URL + 'configuraciones/' + id, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r))
                .catch(r => reject(r)));
	}

}