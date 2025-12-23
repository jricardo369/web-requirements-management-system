import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Funcional } from '../../model/funcional';
import { AppConfig } from '../../app-config';

@Injectable()
export class FuncionalesService {

    constructor(private http: HttpClient) { }

    obtenerFuncionales(incluirNoHabilitados = false): Promise<Funcional[]> {
        let params = {};
        if (incluirNoHabilitados) params['incluir-no-habilitados'] = true;
        return new Promise((resolve, reject) =>
            this.http.get<Funcional[]>(AppConfig.API_URL + 'funcionales', { withCredentials: true, observe: 'response', params: params })
                .toPromise()
                .then(r => resolve(r.body))
                .catch(r => reject(r)));
    }

    obtenerFuncional(id: number): Promise<Funcional> {
        return new Promise((resolve, reject) =>
            this.http.get<Funcional>(AppConfig.API_URL + 'funcionales/' + id, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body))
                .catch(r => reject(r)));
    }

    crearFuncional(funcional: Funcional): Promise<Funcional> {
        return new Promise((resolve, reject) =>
            this.http.post<Funcional>(AppConfig.API_URL + 'funcionales', funcional, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body))
                .catch(r => reject(r)));
    }

    actualizarFuncional(funcional: Funcional): Promise<Funcional> {
        let id = funcional.id;
        return new Promise((resolve, reject) =>
            this.http.put<Funcional>(AppConfig.API_URL + 'funcionales/' + id, funcional, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body))
                .catch(r => reject(r)));
    }

    eliminarFuncional(id: number): Promise<any> {
        return this.http
            .delete(AppConfig.API_URL + 'funcionales/' + id, { withCredentials: true, observe: 'response' })
            .toPromise();
    }

}