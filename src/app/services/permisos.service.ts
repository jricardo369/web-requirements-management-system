import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';

import { Permiso } from '../../model/permiso';
import { AppConfig } from '../../app-config';

@Injectable()
export class PermisosService {

	constructor(private http: HttpClient) {}

	obtenerPermisos(): Promise<Permiso[]> {
        return new Promise((resolve, reject) =>
            this.http.get<Permiso[]>(AppConfig.API_URL + 'permisos', { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body))
                .catch(r => reject(r)));
	}
	
	obtenerPermiso(id: number): Promise<Permiso> {
		return new Promise((resolve, reject) =>
            this.http.get<Permiso>(AppConfig.API_URL + 'permisos/' + id, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body))
                .catch(r => reject(r)));
	}
	
}