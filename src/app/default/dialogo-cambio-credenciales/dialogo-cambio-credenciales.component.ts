import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { SessionService } from '../../services/session.service';
import { UtilService } from '../../services/util.service';
import { Usuario } from '../../../model/usuario';

@Component({
	selector: 'app-dialogo-cambio-credenciales',
	templateUrl: './dialogo-cambio-credenciales.component.html',
	styleUrls: ['./dialogo-cambio-credenciales.component.scss']
})
export class DialogoCambioCredencialesComponent {

	usuario: Usuario = new Usuario();

	tab: number = 1;

	cambiandoContrasena: boolean = false;
	cambiandoCorreo: boolean = false;
	quitandoFoto: boolean = false;

	password0: string = "";

	password1: string = "";
	password2: string = "";

	email1: string = "";
	email2: string = "";

	cargando = false;

	constructor(
		private utilService: UtilService,
		private sessionService: SessionService,
		private router: Router,
		public dialogRef: MatDialogRef<DialogoCambioCredencialesComponent>,
		@Inject(MAT_DIALOG_DATA) public data: any) {
		this.sessionService.getUsuario()
			.then(u => {
				this.usuario = u;
			}).catch(r => alert(r));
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
								this.cambiado();
							})
							.catch(r => this.utilService.mostrarDialogoSimple("Error " + r.status, r.text))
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
							this.cambiado();
						})
						.catch(err => this.utilService.manejarError(err))
						.then(() => this.cargando = false);
				}).catch(err => this.utilService.manejarError(err));
		}

	}

	limpiarCampos() {
		this.password0 = "";

		this.password1 = "";
		this.password2 = "";
	
		this.email1 = "";
		this.email2 = "";
	}

	cerrar() { this.dialogRef.close(); }

    cambiado() { this.dialogRef.close('cambiado'); }

}
