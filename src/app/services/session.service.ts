import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Usuario } from '../../model/usuario';
import { AppConfig } from '../../app-config';
import { Permiso } from '../../model/permiso';


@Injectable()
export class SessionService {

    public idUsuario: number = 0;
    public idConsultor: number = 0;

    public permisosUsuario: Permiso[] = [];

    private lastValidation: number = 0;
    private usuarioPromise: Promise<Usuario>;

    constructor(private http: HttpClient) {
    }

    isSessionValid(): Promise<boolean> {

        return new Promise((resolve, reject) => {
            let t = new Date().getTime() - this.lastValidation;
            let s = t / 1000.0;
            let m = s / 60;
            // console.log("minutes since last validation: " + m);
            if (m > 5) {
                this.http.get<Usuario>((AppConfig.API_URL + "sesion") + "/usuario", { withCredentials: true, observe: 'response' }).toPromise().then(r => {
                    if (r.status == 200) {
                        resolve(true);
                        this.lastValidation = new Date().getTime();
                        this.idUsuario = r.body.id;
                        this.permisosUsuario = r.body.permisos;
                        // console.log(this.permisosUsuario)
                        try {
                            this.idConsultor = r.body.consultor.id;
                        } catch (exe) {
                            this.idConsultor = -1;
                        }
                    } else {
                        resolve(false);
                    }
                }).catch(r => {
                    if (r.status == 401) resolve(false);
                    else reject(r);
                });
            } else { resolve(true); }
        });;
    }

    iniciarSesion(username: string, password: string): Promise<any> {
        this.usuarioPromise = null;
        return this.http.post((AppConfig.API_URL + "sesion"),
            { usuario: username, password: password },
            { withCredentials: true, observe: 'response' })
            .toPromise();
    }

    cerrarSesion(): Promise<boolean> {

        return new Promise((resolve, reject) => this.http.delete<boolean>((AppConfig.API_URL + "sesion"), { withCredentials: true, observe: 'response' }).toPromise().then(r => {
            this.lastValidation = 0;
            resolve(r.body);
        }).catch(r => reject(r)));
    }

    getUsuario(): Promise<Usuario> {
        if (this.usuarioPromise == null) {
            this.usuarioPromise = new Promise<Usuario>((resolve, reject) => {
                this.http.get<Usuario>((AppConfig.API_URL + "sesion") + "/usuario", { withCredentials: true, observe: 'response' })
                    .toPromise()
                    .then(r => {
                        if (r.status == 200) resolve(r.body);
                        else resolve(null);
                    }).catch(r => {
                        if (r.status == 401) resolve(null);
                        else reject(r);
                    });
            })
        }
        return this.usuarioPromise;
    }

    cambiarCredenciales(oldPassword: string, newPassword: string, newEmail: string): Promise<any> {
        return this.http.put(AppConfig.API_URL + "sesion/usuario/credenciales", {
            oldPassword: oldPassword,
            newPassword: newPassword,
            newEmail: newEmail
        }, { withCredentials: true }).toPromise();
    }

    cambiarFoto(usuario: string, foto: string): Promise<any> {
        return new Promise((resolve, reject) =>
            this.http.post<any>(AppConfig.API_URL + "usuarios/foto/" + usuario, foto, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body as any))
                .catch(r => reject(r))
        );
    }

    quitarFoto(usuario: string): Promise<any> {
        return new Promise((resolve, reject) =>
            this.http.delete<any>(AppConfig.API_URL + "usuarios/foto/" + usuario, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body as any))
                .catch(r => reject(r))
        );
    }

    recupera(username: string): Promise<string> {
        return new Promise((resolve, reject) => {
            this.http.get<string>((AppConfig.API_URL + "sesion") + "/resetpassword?username=" + username, { withCredentials: true, observe: 'response' })
                .toPromise()
                .then(r => resolve(r.body))
                .catch(r => {
                    if (r.status == 401) resolve(null);
                    else reject(r)
                });
        });
    }

    reiniciarContrasenia(username: string, password: string): Promise<any> {
        return new Promise((resolve, reject) => {
            this.http
                .put(AppConfig.API_URL + "sesion/cambio-pass-inicial", null, {
                    params: new HttpParams().set("username", username).set("pass", password),
                    withCredentials: true,
                    observe: 'response'
                })
                .toPromise()
                .then(response => {
                    resolve(response.body as any);
                }).catch(r => reject(r));
        });

    }

}