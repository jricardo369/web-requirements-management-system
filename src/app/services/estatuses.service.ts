import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';


import { Estatus } from '../../model/estatus';
import { AppConfig } from '../../app-config';

@Injectable()
export class EstatusesService {

    constructor(private http: HttpClient) { }

    obtenerEstatuses(): Promise<Estatus[]> {
        return new Promise((resolve, reject) =>
            this.http.get<Estatus[]>(AppConfig.API_URL + 'estatuses', { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body))
                .catch(r => reject(r)));
    }

    obtenerEstatus(id: string): Promise<Estatus> {
        return new Promise((resolve, reject) =>
            this.http.get<Estatus>(AppConfig.API_URL + 'estatuses/' + id, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body))
                .catch(r => reject(r)));
    }

    crearEstatus(estatus: Estatus): Promise<Estatus> {
        return new Promise((resolve, reject) =>
            this.http.post<Estatus>(AppConfig.API_URL + 'estatuses', estatus, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body))
                .catch(r => reject(r)));
    }

    actualizarEstatus(estatus: Estatus): Promise<Estatus> {
        let id = estatus.id;
        return new Promise((resolve, reject) =>
            this.http.put<Estatus>(AppConfig.API_URL + 'estatuses/' + id, estatus, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body))
                .catch(r => reject(r)));
    }

    eliminarEstatus(id: string): Promise<any> {
        return new Promise((resolve, reject) =>
            this.http.delete(AppConfig.API_URL + 'estatuses/' + id, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r))
                .catch(r => reject(r)));
    }

}