import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Usuario } from '../../../model/usuario';
import { SessionService } from '../../services/session.service';
import { UtilService } from '../../services/util.service';

@Component({
    selector: 'cambio-credenciales-component',
    templateUrl: './cambio-credenciales.component.html'
})
export class CambioCredencialesComponent {

    usuario: Usuario = new Usuario();

    cambiandoContrasena: boolean = false;
    cambiandoCorreo: boolean = false;
    cambiandoFoto: boolean = false;
    quitandoFoto: boolean = false;

    password0: string = "";

    password1: string = "";
    password2: string = "";

    email1: string = "";
    email2: string = "";

    cargando = false;

    public file: File;

    constructor(
        private utilService: UtilService,
        private sessionService: SessionService,
        private router: Router
    ) {
        this.sessionService.getUsuario().then(u => {
            
                this.usuario = u;
        }).catch(r => alert(r));
        this.quitandoFoto = false;
    }

    cambiarPassword() {
        if (this.password1 != this.password2) {
            this.utilService.mostrarDialogoSimple(
                "Las contraseñas no coinciden", 
                "Ambas contraseñas deben coincidir"
            );
        } else {
            this.utilService
                .mostrarDialogoSimple(
                    "Cambiar contraseña",
                    "Estás a punto de cambiar de contraseña, una vez cambiada se cerrará la sesión y tendras que ingresar con tus nuevas credenciales",
                    "Cambiar",
                    "Cancelar",
                    'accent')
                .then(result => {
                    if (result == 'ok') {
                        this.cargando = true;
                        this.sessionService
                            .cambiarCredenciales(this.password0, this.password1, null)
                            .then(r => {
                                if (r.status >= 200 && r.status < 300) {
                                    let noImportaElResultadoNavega = r => this.router.navigate(['/ingresar']);
                                    this.sessionService.cerrarSesion().then(noImportaElResultadoNavega).catch(noImportaElResultadoNavega);
                                } else {
                                    this.utilService.mostrarDialogoSimple("Error " + r.status, r.text());
                                }
                            })
                            .catch(r => this.utilService.mostrarDialogoSimple("Error " + r.status, r.text()))
                            .then(() => this.cargando = false);
                    }
                });
        }
    }

    cambiarCorreo() {

        if (this.email1 != this.email2) {
            this.utilService.mostrarDialogoSimple(
                "Las direcciones no coinciden",
                "Ambas direcciones deben coincidir"
            );
        } else {
            this.utilService
                .mostrarDialogoSimple(
                    "Cambiar correo electrónico",
                    "Estás a punto de cambiar tu dirección de correo electrónico, una vez cambiada se cerrará la sesión para que los cambios surtan efecto",
                    "Cambiar correo electrónico",
                    "Cancelar"
                ).then(result => {
                    if (result != 'ok') return;
                    this.cargando = true;
                    this.sessionService
                        .cambiarCredenciales(this.password0, null, this.email1)
                        .then(e => {
                            let noImportaElResultadoNavega = r => this.router.navigate(['/ingresar']);
                            this.sessionService
                                .cerrarSesion()
                                .then(noImportaElResultadoNavega)
                                .catch(noImportaElResultadoNavega);
                        })
                        .catch(err => this.utilService.manejarError(err))
                        .then(() => this.cargando = false);
                }).catch(err => this.utilService.manejarError(err));
        }

    }

    onFileSelected(files: FileList) { this.file = files.length ? files.item(0) : null; }

    cambiarFoto() {        
        this.utilService.mostrarDialogoSimple(
            "Cambiar foto",
            "Estás a punto de cambiar tu foto, una vez cambiada se cerrará la sesión para que los cambios surtan efecto",
            "Cambiar foto",
            "Cancelar"
        ).then(result => {
            if (result != 'ok') return;
            this.cargando = true;

            let stringFoto: string = "";
            this.getBase64(this.file)
                .then(data => {
                    console.log(data)
                    stringFoto = data.replace(/^data:.+;base64,/, '').toString();
                    console.log(stringFoto);
                    console.log("numero de caracteres = " + stringFoto.length);

                    this.sessionService
                        .cambiarFoto(this.usuario.username, stringFoto)
                        .then(e => {
                            let noImportaElResultadoNavega = r => this.router.navigate(['/ingresar']);
                            this.sessionService
                                .cerrarSesion()
                                .then(noImportaElResultadoNavega)
                                .catch(noImportaElResultadoNavega);
                        })
                        .catch(err => this.utilService.manejarError(err))
                        .then(() => this.cargando = false);
                });
        }).catch(err => this.utilService.manejarError(err));
    }

    getBase64(file) {
        return new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result.toString());
            reader.onerror = error => reject(error);
        });
    }

    quitarFoto() {        
        this.utilService.mostrarDialogoSimple(
            "Quitar foto",
            "Estás a punto de quitar tu foto, una vez quitada se cerrará la sesión para que los cambios surtan efecto",
            "Quitar foto",
            "Cancelar"
        ).then(result => {
            if (result != 'ok') return;
            this.cargando = true;

            this.sessionService
                .quitarFoto(this.usuario.username)
                .then(e => {
                    let noImportaElResultadoNavega = r => this.router.navigate(['/ingresar']);
                    this.sessionService
                        .cerrarSesion()
                        .then(noImportaElResultadoNavega)
                        .catch(noImportaElResultadoNavega);
                })
                .catch(err => this.utilService.manejarError(err))
                .then(() => this.cargando = false);
        }).catch(err => this.utilService.manejarError(err));
    }

}
