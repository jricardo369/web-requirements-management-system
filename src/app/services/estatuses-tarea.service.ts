import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AppConfig } from '../../app-config';
import { EstatusTarea } from './../../model/estatus-tarea';

@Injectable({
	providedIn: 'root'
})
export class EstatusesTareaService {

	constructor(private http: HttpClient) {}

	obtenerEstatusesTarea(): Promise<EstatusTarea[]> {
        return new Promise((resolve, reject) =>
            this.http.get<EstatusTarea[]>(AppConfig.API_URL + 'estatuses-tarea', { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body))
                .catch(r => reject(r)));
	}
}
