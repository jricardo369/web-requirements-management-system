import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { DomSanitizer } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { AppConfig } from './../../../app-config';
import { SessionService } from '../../services/session.service';
import { UtilService } from '../../services/util.service';

@Component({
  selector: 'app-dialogo-foto-perfil',
  templateUrl: './dialogo-foto-perfil.component.html',
  styleUrls: ['./dialogo-foto-perfil.component.scss']
})
export class DialogoFotoPerfilComponent {

    cerrar: boolean = false;
    quitandoFoto: boolean = false;

	public file: File;
	usuario: string = "";

    foto: any;
    fotoString: string = "";

    constructor(
        private utilService: UtilService,
        private sessionService: SessionService,
        private domSanitizer: DomSanitizer,
        private router: Router,
        public dialogRef: MatDialogRef<DialogoFotoPerfilComponent>,
        @Inject(MAT_DIALOG_DATA) public data: any) {
			this.usuario = data.usuario;
            this.fotoString = data.foto;
            this.getImagen(this.fotoString);
    }

	onFileSelected(files: FileList) { 
        this.file = files.length && files.item(0).type.startsWith('image/') ? files.item(0) : null; 
        if (this.file) this.mostrarFotoSeleccionada();
    }

    cambiarFoto() {
		this.cerrar = true;      
        this.utilService.mostrarDialogoSimple(
            "Cambiar foto",
            "Estás a punto de cambiar tu foto, una vez cambiada se cerrará la sesión para que los cambios surtan efecto",
            "Cambiar foto",
            "Cancelar",
			'accent'
        ).then(result => {
            if (result != 'ok') return;

            let stringFoto: string = "";
            this.getBase64(this.file)
                .then(data => {
                    console.log(data)
                    stringFoto = data.replace(/^data:.+;base64,/, '').toString();
                    console.log(stringFoto);
                    console.log("numero de caracteres = " + stringFoto.length);

                    this.sessionService
                        .cambiarFoto(this.usuario, stringFoto)
                        .then(e => {
                            let noImportaElResultadoNavega = r => this.router.navigate(['/ingresar']);
                            this.sessionService
                                .cerrarSesion()
                                .then(noImportaElResultadoNavega)
                                .catch(noImportaElResultadoNavega);
                        })
                        .catch(err => this.utilService.manejarError(err));
                });

            // 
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
		this.cerrar = true;     
        this.utilService.mostrarDialogoSimple(
            "Quitar foto",
            "Estás a punto de quitar tu foto, una vez quitada se cerrará la sesión para que los cambios surtan efecto",
            "Quitar foto",
            "Cancelar",
			'accent'
        ).then(result => {
            if (result != 'ok') return;

            this.sessionService
                .quitarFoto(this.usuario)
                .then(e => {
                    let noImportaElResultadoNavega = r => this.router.navigate(['/ingresar']);
                    this.sessionService
                        .cerrarSesion()
                        .then(noImportaElResultadoNavega)
                        .catch(noImportaElResultadoNavega);
                })
                .catch(err => this.utilService.manejarError(err));
        }).catch(err => this.utilService.manejarError(err));
    }

    getImagen(imgString: string) {
        if (imgString) {
            /*var Buffer = require('buffer').Buffer;
            var base64String = Buffer.from(imgString, 'hex').toString('base64');*/
            this.foto = this.domSanitizer.bypassSecurityTrustResourceUrl(imgString);
        }
        else {
            this.foto = AppConfig.DEFAULT_USER_AVATAR;
        }
    }

    mostrarFoto() {
        if(this.quitandoFoto) this.foto = AppConfig.DEFAULT_USER_AVATAR;
        else if (this.file) this.mostrarFotoSeleccionada();
        else this.getImagen(this.fotoString);
    }

    mostrarFotoSeleccionada() {
        var reader = new FileReader();
        reader.onload = (event: any) => {
            this.foto = event.target.result;
        }
        reader.readAsDataURL(this.file);
    } 

    // cerrar() { this.dialogRef.close(); }
}
