import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';


import { EstatusLider } from '../../model/estatus-lider';
import { AppConfig } from '../../app-config';

@Injectable()
export class EstatusesLiderService {

	constructor(private http: HttpClient) {}

	obtenerEstatusesLider(): Promise<EstatusLider[]> {
        return new Promise((resolve, reject) =>
            this.http.get<EstatusLider[]>(AppConfig.API_URL + 'estatuses-lider', { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body))
                .catch(r => reject(r)));
	}
	
	obtenerEstatusLider(id: string): Promise<EstatusLider> {
		return new Promise((resolve, reject) =>
            this.http.get<EstatusLider>(AppConfig.API_URL + 'estatuses-lider/' + id, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body))
                .catch(r => reject(r)));
	}
	
	crearEstatusLider(estatusLider: EstatusLider): Promise<EstatusLider> {
		return new Promise((resolve, reject) =>
            this.http.post<EstatusLider>(AppConfig.API_URL + 'estatuses-lider', estatusLider, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body))
                .catch(r => reject(r)));
	}
	
	actualizarEstatusLider(estatusLider: EstatusLider): Promise<EstatusLider> {
		let id = estatusLider.id;
		return new Promise((resolve, reject) =>
            this.http.put<EstatusLider>(AppConfig.API_URL + 'estatuses-lider/' + id, estatusLider, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body))
                .catch(r => reject(r)));
	}
	
	eliminarEstatusLider(id: string): Promise<any> {
		return new Promise((resolve, reject) =>
            this.http.delete(AppConfig.API_URL + 'estatuses-lider/' + id, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r))
                .catch(r => reject(r)));
	}

}