import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';

import { Ricefw } from '../../model/ricefw';
import { AppConfig } from '../../app-config';

@Injectable()
export class RicefwsService {

	constructor(private http: HttpClient) {}

	obtenerRicefws(): Promise<Ricefw[]> {
        return new Promise((resolve, reject) =>
            this.http.get<Ricefw[]>(AppConfig.API_URL + 'ricefws', { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body))
                .catch(r => reject(r)));
	}
	
	obtenerRicefw(id: string): Promise<Ricefw> {
		return new Promise((resolve, reject) =>
            this.http.get<Ricefw>(AppConfig.API_URL + 'ricefws/' + id, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body))
                .catch(r => reject(r)));
	}
	
	crearRicefw(ricefw: Ricefw): Promise<Ricefw> {
		return new Promise((resolve, reject) =>
            this.http.post<Ricefw>(AppConfig.API_URL + 'ricefws', ricefw, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body))
                .catch(r => reject(r)));
	}
	
	actualizarRicefw(ricefw: Ricefw): Promise<Ricefw> {
		let id = ricefw.id;
		return new Promise((resolve, reject) =>
            this.http.put<Ricefw>(AppConfig.API_URL + 'ricefws/' + id, ricefw, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body))
                .catch(r => reject(r)));
	}
	
	eliminarRicefw(id: string): Promise<any> {
		return new Promise((resolve, reject) =>
            this.http.delete(AppConfig.API_URL + 'ricefws/' + id, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r))
                .catch(r => reject(r)));
	}

}