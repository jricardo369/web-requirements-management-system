import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AppConfig } from '../../app-config';
import { TipoTarea } from './../../model/tipo-tarea';

@Injectable({
	providedIn: 'root'
})
export class TiposTareaService {

	constructor(private http: HttpClient) {}

	obtenerTiposTarea(): Promise<TipoTarea[]> {
        return new Promise((resolve, reject) =>
            this.http.get<TipoTarea[]>(AppConfig.API_URL + 'tipo-tarea', { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body))
                .catch(r => reject(r)));
	}
}
