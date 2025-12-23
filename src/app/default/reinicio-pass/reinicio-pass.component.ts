import { Component } from '@angular/core';
import { SessionService } from '../../services/session.service';
import { Router } from '@angular/router';
import { UtilService } from '../../services/util.service';
import { Usuario } from '../../../model/usuario';

@Component({
  selector: 'login-component',
  templateUrl: './reinicio-pass.component.html'
})
export class ReinicioPassComponent{
  
  user: Usuario = new Usuario();
  loading: boolean = false;

  password: string = null;
  confirmPassword: string = null;

  dialogVisible = false;
  dialogTitle = "";
  dialogText = "";

  constructor(
    private sessionService: SessionService,
    private router: Router,
    private utilService: UtilService) { }

  reiniciar() {
    if (this.password === this.confirmPassword) {
      this.loading = true;
      this.sessionService.reiniciarContrasenia(localStorage.getItem('usuario'), this.password)
        .then(response => {
          this.utilService.mostrarDialogoSimple(
            response.success == true ? "Contraseña reiniciada satisfactoriamente" : "Error al reiniciar la contraseña",
            response.message
          );
          if(response.success == true) this.router.navigate(['/ingresar']);
        })
        .catch(reason => this.utilService.manejarError(reason))
        .then(() => {
          this.sessionService.cerrarSesion()
          .then().catch(reason => this.utilService.manejarError(reason));
          this.loading = false;
        });
        /*this.utilService.mostrarDialogoSimple(
          "Contraseña reiniciada satisfactoriamente",
          "response.message"
        );
        this.router.navigate(['/ingresar'])*/
    } else {
      this.utilService.mostrarDialogoSimple(
        "Error al reiniciar la contraseña",
        "Las contraseñas ingresadas en el campo 'contraseña nueva' y 'confirmar contraseña nueva' no coinciden, verifique por favor."
      );
    }
  }

  cancelar = () => this.router.navigate(['/ingresar']);

}
