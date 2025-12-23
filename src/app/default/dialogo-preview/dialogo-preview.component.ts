import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
	selector: 'app-dialogo-preview',
	templateUrl: './dialogo-preview.component.html',
	styleUrls: ['./dialogo-preview.component.scss']
})
export class DialogoPreviewComponent {

	local: boolean = false;
	tipo: string = "";
	url: string = "";
	file: File;

	titulo: string = "";
	
	safeSrc: SafeResourceUrl;
	constructor(
		public dialogRef: MatDialogRef<DialogoPreviewComponent>,
		@Inject(MAT_DIALOG_DATA) public data: any, 
		private sanitizer: DomSanitizer) {
			this.local = data.local;
			if (this.local) {
				this.file = data.archivo
				let stringFoto: string = "";
				this.getBase64(this.file)
					.then(data => {
						this.titulo = this.file.name;
						this.safeSrc = data;
					});

			} else {
				this.tipo = data.tipo;
				this.url = data.url;
				// var baseUrl = API_URL.split("/", 3);
				let aux = this.url.split("/");
				this.titulo = aux[aux.length - 1];
				this.safeSrc =  this.sanitizer.bypassSecurityTrustResourceUrl(this.url);
			}
	}

	getBase64(file) {
        return new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result.toString());
            reader.onerror = error => reject(error);
        });
    }

	aceptar() { this.dialogRef.close(); }
}
