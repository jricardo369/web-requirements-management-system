import { Component } from '@angular/core';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { Usuario } from '../../../model/usuario';
import { SessionService } from '../../services/session.service';
import { UtilService } from '../../services/util.service';

@Component({
    selector: 'login-component',
    templateUrl: './login.component.html'
})
export class LoginComponent {

    user: Usuario = new Usuario();
    loading: boolean = true;

    dialogVisible = false;
    dialogTitle = "";
    dialogText = "";

    constructor(private sessionService: SessionService, private router: Router, private utilService: UtilService) {
        this.utilService.deshabilitaRetroceso();
        this.sessionService.isSessionValid().then(valid => {
            if (valid) this.inicio();
            else this.loading = false;
        }).catch(err => this.loading = false)
    }

    inicio() {
        this.router.navigate(['/inicio']);
    }

    recupera() {
        this.router.navigate(['/recupera']);
    }

    ingresar() {
        this.loading = true;
        this.sessionService.iniciarSesion(this.user.username, this.user.password).then(success => {
            console.log("SUCCESS : " + success)
            localStorage.setItem('usuario', this.user.username);
            if (success) {
                this.sessionService.getUsuario().then(u => {
                    let usuario: Usuario = u;
                    // usuario.passInicial = true;
                    if (usuario.passInicial) {
                        this.sessionService.cerrarSesion()
                            .then(r => this.router.navigate(['/reinicio-pass']))
                            .catch(r => console.error(r))
                            .then(() => {
                                this.user.username = "";
                                this.user.password = "";
                            })
                        }
                    else this.inicio();
                });
            }
            else {
                this.dialogVisible = true;
                this.dialogTitle = "Credenciales son incorrectas";
                this.dialogText = "El usuario o la contraseña no coinciden, verifique sus credenciales y pruebe de nuevo";
            }
        }).catch(error => {
            if (error instanceof HttpErrorResponse) {
                this.utilService.mostrarDialogoSimple("Error " + error.status, error.error);
            } else this.utilService.manejarError(error);
        }).then(r => this.loading = false);
    }
}
