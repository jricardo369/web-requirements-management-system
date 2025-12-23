import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpResponse } from '@angular/common/http';

import { Requerimiento } from '../../model/requerimiento';
import { CostoDeConsultor, CostoDeConsultorPK } from '../../model/costo-de-consultor';
import { AppConfig } from '../../app-config';

export class Filter {
    campo: string = 'proyecto.nombre';
    operador = 'startsWith';
    valor = null;
}

@Injectable()
export class RequerimientosService {

    constructor(private http: HttpClient) { }

    public filters: Filter[] = [];

    obtenerRequerimientos(anio?: string): Promise<Requerimiento[]> {
        let params = new HttpParams();
        if (anio) {
            params = params.set('anio', anio);
        }
        return new Promise((resolve, reject) =>
            this.http.get<Requerimiento[]>(AppConfig.API_URL + 'requerimientos', { params: params, withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(Requerimiento.parseJsonArray(r.body)))
                .catch(r => reject(r)));
    }

    obtenerRequerimientosPorFiltro(fechaI?: string, fechaF?: string): Promise<Requerimiento[]> {
        let params = new HttpParams();
        params = params.set('fechai', fechaI);
        params = params.set('fechaf', fechaF);
        return new Promise((resolve, reject) =>
            this.http.get<Requerimiento[]>(AppConfig.API_URL + 'requerimientos/por-filtros', { params: params, withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(Requerimiento.parseJsonArray(r.body)))
                .catch(r => reject(r)));
    }

    obtenerRequerimientosPorProyecto(fechaI: string, fechaF: string): Promise<any[]> {
        let params = new HttpParams();
        params = params.set('fechai', fechaI);
        params = params.set('fechaf', fechaF);
        return new Promise((resolve, reject) =>
            this.http.get<any[]>(AppConfig.API_URL + 'requerimientos/por-proyecto-y-horas', { params: params, withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body))
                .catch(r => reject(r)));
    }

    obtenerRequerimientosDeTester(idUsuario: number, anio?: string): Promise<Requerimiento[]> {
        let params = new HttpParams();
        
        if (anio) {
            params = params.set('anio', anio);
        }
        return new Promise((resolve, reject) =>
            this.http.get<Requerimiento[]>(AppConfig.API_URL + 'requerimientos/' + idUsuario + '/tester', { params: params, withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(Requerimiento.parseJsonArray(r.body)))
                .catch(r => reject(r)));
    }

    obtenerRequerimientosDeConsultor(idUsuario: number): Promise<Requerimiento[]> {
        return new Promise((resolve, reject) =>
            this.http.get<Requerimiento[]>(AppConfig.API_URL + 'consultores/' + idUsuario + '/requerimientos', { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(Requerimiento.parseJsonArray(r.body)))
                .catch(r => reject(r)));
    }

    obtenerRequerimiento(id: number): Promise<Requerimiento> {
        return new Promise((resolve, reject) =>
            this.http.get<Requerimiento>(AppConfig.API_URL + 'requerimientos/' + id, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(Requerimiento.parseJson(r.body)))
                .catch(r => reject(r)));
    }

    crearRequerimiento(requerimiento: Requerimiento): Promise<Requerimiento> {
        return new Promise((resolve, reject) =>
            this.http.post<Requerimiento>(AppConfig.API_URL + 'requerimientos', requerimiento, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(Requerimiento.parseJson(r.body)))
                .catch(r => reject(r)));
    }

    actualizarRequerimiento(requerimiento: Requerimiento): Promise<Requerimiento> {
        let id = requerimiento.id;
        return new Promise((resolve, reject) =>
            this.http.put<Requerimiento>(AppConfig.API_URL + 'requerimientos/' + id, requerimiento, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(Requerimiento.parseJson(r.body)))
                .catch(r => reject(r)));
    }

    actualizarEstatusDeRequerimiento(idRequerimiento: number, idEstatus: string) {
        return new Promise((resolve, reject) =>
            this.http.put(AppConfig.API_URL + 'requerimientos/' + idRequerimiento + '/estatus', idEstatus, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body))
                .catch(r => reject(r)));
    }

    actualizarCostoDeConsultorParaRequerimiento(idRequerimiento: number, idConsultor: number, costo: CostoDeConsultor, idEstatus: string) {
        return new Promise((resolve, reject) =>
            this.http.put(AppConfig.API_URL + 'requerimientos/' + idRequerimiento + '/costo-de-consultor/' + idConsultor + '?id-estatus=' + idEstatus, costo, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body))
                .catch(r => reject(r)));
    }

    eliminarRequerimiento(id: number): Promise<any> {
        return new Promise((resolve, reject) =>
            this.http.delete(AppConfig.API_URL + 'requerimientos/' + id, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r))
                .catch(r => reject(r)));
    }

    exportarRequerimientos(requerimientos: Requerimiento[]): Promise<any> {
        return new Promise((resolve, reject) => {
            this.http
                .post(AppConfig.API_URL + 'reportes/reporte-requerimientos', requerimientos, 
                { 
                    withCredentials: true, 
                    observe: 'response',
                    responseType: 'arraybuffer'
                })
                .toPromise()
                .then(r => resolve(r.body))
                .catch(r => reject(r))
        });
    }

    exportarRequerimientosTester(requerimientos: Requerimiento[]): Promise<any> {
        return new Promise((resolve, reject) => {
            this.http
                .post(AppConfig.API_URL + 'reportes/reporte-requerimientos-tester', requerimientos, 
                { 
                    withCredentials: true, 
                    observe: 'response',
                    responseType: 'arraybuffer'
                })
                .toPromise()
                .then(r => resolve(r.body))
                .catch(r => reject(r))
        });
    }
}
