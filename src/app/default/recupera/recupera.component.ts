import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { HttpResponse } from '@angular/common/http';
import { Usuario } from '../../../model/usuario';
import { SessionService } from '../../services/session.service';
import { UtilService } from '../../services/util.service';

@Component({
    selector: 'login-component',
    templateUrl: './recupera.component.html'
})
export class RecuperaComponent {

    user: Usuario = new Usuario();
    loading: boolean = false;
    private response: HttpResponse<any>;

    dialogVisible = false;
    dialogTitle = "";
    dialogText = "";

    constructor(
        private utilService: UtilService,
        private sessionService: SessionService,
        private router: Router) {
    }

    recuperar() {
        this.loading = true;
        this.sessionService
            .recupera(this.user.username)
            .then(e => {
                this.utilService.mostrarDialogoSimple(
                    "Éxito",
                    "Se enviará un correo de recuperación de contraseña" +
                    " al usuario " + this.user.username + ", esto puede tardar unos minutos."
                );
            })
            .catch(e => this.utilService.manejarError(e))
            .then(() => this.loading = false);
    }

    cancelar = () => this.router.navigate(['/ingresar']);

}
