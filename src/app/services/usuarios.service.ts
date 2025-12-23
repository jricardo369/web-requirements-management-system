import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';

import { Usuario } from '../../model/usuario';
import { AppConfig } from '../../app-config';

@Injectable()
export class UsuariosService {

	constructor(private http: HttpClient) {}

	obtenerUsuarios(): Promise<Usuario[]> {
        return new Promise((resolve, reject) =>
            this.http.get<Usuario[]>(AppConfig.API_URL + 'usuarios', { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body))
                .catch(r => reject(r)));
	}

    obtenerUsuariosNoAdmin(): Promise<Usuario[]> {
        return new Promise((resolve, reject) =>
            this.http.get<Usuario[]>(AppConfig.API_URL + 'usuarios/no-adm', { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body))
                .catch(r => reject(r)));
	}
	
	obtenerUsuario(id: number): Promise<Usuario> {
		return new Promise((resolve, reject) =>
            this.http.get<Usuario>(AppConfig.API_URL + 'usuarios/' + id, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body))
                .catch(r => reject(r)));
	}
	
	crearUsuario(usuario: Usuario): Promise<Usuario> {
		return new Promise((resolve, reject) =>
            this.http.post<Usuario>(AppConfig.API_URL + 'usuarios', usuario, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body))
                .catch(r => reject(r)));
	}
	
	actualizarUsuario(usuario: Usuario): Promise<Usuario> {
		let id = usuario.id;
		return new Promise((resolve, reject) =>
            this.http.put<Usuario>(AppConfig.API_URL + 'usuarios/' + id, usuario, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body))
                .catch(r => reject(r)));
	}
	
	eliminarUsuario(id: number): Promise<any> {
		return new Promise((resolve, reject) =>
            this.http.delete(AppConfig.API_URL + 'usuarios/' + id, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r))
                .catch(r => reject(r)));
	}

}