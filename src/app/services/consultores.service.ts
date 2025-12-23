import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpResponse } from '@angular/common/http';
import { Consultor } from '../../model/consultor';
import { AppConfig } from '../../app-config';

@Injectable()
export class ConsultoresService {

	constructor(private http: HttpClient) {}

	obtenerConsultores(incluir_no_habilitados?: string): Promise<Consultor[]> {
        console.log('obtenerConsultores')
        let params = new HttpParams();
        params = params.set('incluir-no-habilitados', incluir_no_habilitados == 'true' ? 'true' : 'false');
        return new Promise((resolve, reject) =>
            this.http.get<Consultor[]>(AppConfig.API_URL + 'consultores', { withCredentials: true, observe: 'response', params: params })
                .toPromise()
                .then(r => {console.log(r.body);resolve(r.body)})
                .catch(r => reject(r)));
	}
	
	obtenerConsultor(id: number): Promise<Consultor> {
		return new Promise((resolve, reject) =>
            this.http.get<Consultor>(AppConfig.API_URL + 'consultores/' + id, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body))
                .catch(r => reject(r)));
	}
	
	crearConsultor(consultor: Consultor): Promise<Consultor> {
		return new Promise((resolve, reject) =>
            this.http.post<Consultor>(AppConfig.API_URL + 'consultores', consultor, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body))
                .catch(r => reject(r)));
	}
	
	actualizarConsultor(consultor: Consultor): Promise<Consultor> {
		let id = consultor.id;
		return new Promise((resolve, reject) =>
            this.http.put<Consultor>(AppConfig.API_URL + 'consultores/' + id, consultor, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body))
                .catch(r => reject(r)));
	}
	
	eliminarConsultor(id: number): Promise<any> {
		return new Promise((resolve, reject) =>
            this.http.delete(AppConfig.API_URL + 'consultores/' + id, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r))
                .catch(r => reject(r)));
	}

}