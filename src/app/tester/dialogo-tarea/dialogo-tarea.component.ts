import { Component, Inject, OnInit } from '@angular/core';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { SessionService } from '../../services/session.service';
import { UtilService } from '../../services/util.service';
import { Tarea } from './../../../model/tarea';
import { Prioridad } from './../../../model/prioridad';
import { TipoTarea } from './../../../model/tipo-tarea';
import { Comentario } from './../../../model/comentario';
import { Consultor } from '../../../model/consultor';
import { EstatusTarea } from './../../../model/estatus-tarea';
import { TiposTareaService } from '../../services/tipos-tarea.service';
import { EstatusesTareaService } from '../../services/estatuses-tarea.service';
import { TareasService } from '../../services/tareas.service';
import { ComentariosTareaService } from './../../services/comentarios-tarea.service';
import { AdjuntosTareaService } from './../../services/adjuntos-tarea.service';
import { AdjuntoTarea } from './../../../model/adjunto-tarea';
import { AppConfig } from './../../../app-config';
import { UsuariosService } from './../../services/usuarios.service';
import { DialogoPreviewComponent } from './../../default/dialogo-preview/dialogo-preview.component';
import { Usuario } from './../../../model/usuario';

@Component({
	selector: 'app-dialogo-tarea',
	templateUrl: './dialogo-tarea.component.html',
	styleUrls: ['./dialogo-tarea.component.scss']
})
export class DialogoTareaComponent {

	baseHref = document.baseURI;

	usuario: Usuario = new Usuario();

	creando: boolean = false;
	userRole: string = "";
	loading: boolean = false;

	public file: File[] = [];

	tarea: Tarea = new Tarea();
	prioridades: Prioridad[] = [];
	prioridadTarea: Prioridad = new Prioridad();
	tipos: TipoTarea[] = [];
	estatuses: EstatusTarea[] = [];
	comentarios: Comentario[] = [];
	consultores: Consultor[] = [];
    usuarios: Usuario[] = [];
	errores: any = {};

	titulo: string = "";
	idRequerimiento: string = "";
	comentarioTarea: Comentario = new Comentario();
	editandoComentario: boolean = false;

	mostrarResponsable: boolean = false;

	adjuntosTarea: AdjuntoTarea[] = [];

  	constructor(
		private utilService: UtilService,
		private sessionService: SessionService,
		private tiposTareaService: TiposTareaService,
		private estatusesTareaService: EstatusesTareaService,
        private tareasService: TareasService,
		private comentariosTareaService: ComentariosTareaService,
		private adjuntosTareaService: AdjuntosTareaService,
		private usuariosService: UsuariosService,
		private router: Router,
        private dialog: MatDialog,
		public dialogRef: MatDialogRef<DialogoTareaComponent>,
		@Inject(MAT_DIALOG_DATA) public data: any) {
			this.tarea.requerimiento = data.requerimiento;
			this.consultores = data.requerimientoConsultores;
			this.idRequerimiento = data.idRequerimiento;

			this.creando = data.creando;
			this.userRole = data.userRole;

			this.prioridades.push({id: 1, descripcion:'Urgente'});
			this.prioridades.push({id: 2, descripcion:'Alta'});
			this.prioridades.push({id: 3, descripcion:'Media'});
			this.prioridades.push({id: 4, descripcion:'Baja'});

			Promise.all([
				this.tiposTareaService.obtenerTiposTarea(),
				this.estatusesTareaService.obtenerEstatusesTarea(),
				this.sessionService.getUsuario(),
				this.usuariosService.obtenerUsuariosNoAdmin()
			]).then((results: any) => {

				let index = 0;

				this.tipos = results[index++];
				this.estatuses = results[index++];
				this.usuario = (results[index++] as Usuario);
				this.usuarios = results[index++];

				if (this.creando) {
					this.titulo = "Crear " + (this.userRole == "tester" ? "Incidencia" : "Tarea");
					this.tarea.tipoTarea = this.tipos.find(t => t.codigo == (this.userRole == "tester" ? "INC" : "TAR"));
					this.prioridadTarea = this.prioridades.find(p => p.id == 4);
					this.tarea.estatusTarea = this.estatuses.find(e => e.id == "1");
				}

			}).catch(error => console.error(error));

			if (!this.creando) {
				this.tarea.idTarea = data.idTarea;
				this.refrescar();
			}
	}

	onFileSelected(files: FileList) {
		let noImages = false;
		//this.file = [];
		for (let i = 0; i < files.length; i++) {
			if(files.item(i).type.startsWith('image/')) this.file.push(files.item(i));
			else noImages = true;
		}
		//mostrar mensaje de error
	}

	agregarConsultor(idConsultor: number) {
        if (!this.tarea.responsables) this.tarea.responsables = [];
        if(this.verificarConsultorIncluido(idConsultor)) this.removerConsultor(idConsultor);
        else this.tarea.responsables.push(idConsultor);
    }

    removerConsultor(idConsultor: number) {
        let start = this.tarea.responsables.findIndex(f => f == idConsultor);
        this.tarea.responsables.splice(start, 1);
    }

    verificarConsultorIncluido(idConsultor: number): boolean {
        return this.tarea.responsables.some(c => c == idConsultor);
    }

	formatoFechaComentario(fecha: string): string {
		const event = new Date(fecha);
		event.setHours(event.getHours() - (event.getTimezoneOffset() / 60));
		const options = { hourCycle: "h12", weekday: "short", year: "numeric", month: "short", day: "numeric", hour:"2-digit", minute:"2-digit" };
		return event.toLocaleDateString(undefined, options);
	}

	refrescar() {
		this.tareasService
            .obtenerTarea(this.tarea.idTarea)
            .then(tarea => {
				this.tarea = tarea;
				this.titulo = this.tarea.titulo;
				this.tarea.tipoTarea = this.tipos.find(t => t.codigo == this.tarea.tipoTarea.codigo);
				this.prioridadTarea = this.prioridades.find(p => p.id == this.tarea.prioridad);
				this.tarea.estatusTarea = this.estatuses.find(e => e.id == this.tarea.estatusTarea.id);

				this.obtenerAdjuntos();
				this.obtenerComentarios();


			})
            .catch(error => console.error(error))
	}

	mostrarResponsables(id: number): string {
        return this.consultores.find(c => c.id == id) ? this.consultores.find(c => c.id == id).nombre : id.toString();
    }

    mostrarCreador(id: number): string {
        return this.usuarios.find(u => u.id == id) ? this.usuarios.find(u => u.id == id).nombre : id.toString();
    }

	mostrarFotoResponsable(id: number): string {
		let usuariosConsultor: Usuario[] = [];

		this.usuarios.forEach(u => {
			if(u.consultor) usuariosConsultor.push(u);
		});
		let rutaFoto = "";
        if(usuariosConsultor.find(u => u.consultor.id == id)) rutaFoto = usuariosConsultor.find(u => u.consultor.id == id).foto;
		// console.log(rutaFoto? true: false);
		return rutaFoto? rutaFoto: AppConfig.DEFAULT_USER_AVATAR;
	}

	mostrarFotoCreador(id: number): string {
		let rutaFoto = "";
		if(this.usuarios.find(u => u.id == id)) rutaFoto = this.usuarios.find(u => u.id == id).foto;
		return rutaFoto? rutaFoto: AppConfig.DEFAULT_USER_AVATAR;
	}

	crearTarea(){
		const fecha = new Date();
		this.tarea.fechaCreacion = 
			fecha.getFullYear() + '-' +
			this.withLeadingZeros(fecha.getMonth() + 1, 2) + '-' + 
			this.withLeadingZeros(fecha.getDay() + 1, 2) + ' ' +
			this.withLeadingZeros(fecha.getHours(), 2) + ':' +
			this.withLeadingZeros(fecha.getMinutes(), 2) + ':' +
			this.withLeadingZeros(fecha.getSeconds(), 2);
		this.tarea.creador = this.usuario.id;
		console.log(this.tarea)
		this.tarea.prioridad = this.prioridadTarea.id;

		this.tareasService
            .crearTarea(this.tarea)
            .then(tarea => {

				this.adjuntarArchivos(this.file, tarea.idTarea);

				this.creado();})
            .catch(error => console.error(error))

		// const event = new Date();
		// const options = { hour12: true, weekday: "short", year: "numeric", month: "short", day: "numeric", hour:"2-digit", minute:"2-digit", second:"2-digit" };
		// console.log(event.toLocaleDateString(undefined, options));
	}

	withLeadingZeros(integer: number, digits: number): string {
		let n = '' + Number.parseInt('' + integer);
		for (let i = n.length; i < digits; i++) n = '0' + n;
		return n;
	}

	getBase64(file) {
        return new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result.toString());
            reader.onerror = error => reject(error);
        });
    }

	editarTarea() {
		this.tarea.prioridad = this.prioridadTarea.id;
		this.tareasService
            .actualizarTarea(this.tarea)
            .then(tarea => {
				this.adjuntarArchivos(this.file, this.tarea.idTarea);
				this.editado()})
            .catch(error => console.error(error))
	}

	eliminarTarea() {
		this.utilService
            .mostrarDialogoSimple(
                "Eliminar " + this.tarea.titulo,
                "Está a punto de eliminar la tarea: " + this.tarea.titulo + ", esta operación es irreversible.",
                "Eliminar",
                "Cancelar",
                'accent')
            .then(result => {
                if (result == 'ok') {
					this.tareasService
						.eliminarTarea(this.tarea.idTarea)
						.then(tarea => this.editado())
						.catch(error => console.error(error))
				}
			});
	}

	obtenerAdjuntos() {
		this.adjuntosTareaService
            .obtenerAdjuntosDeTarea(this.tarea.idTarea)
            .then(adjuntos => {
				this.adjuntosTarea = adjuntos;
			})
            .catch(error => console.error(error))
	}

	adjuntarArchivos(files: File[], idTarea: string) {
		
		files.forEach(file => {
			let stringFoto: string = "";
			this.getBase64(file)
				.then(data => {
					stringFoto = data.replace(/^data:.+;base64,/, '').toString();

					let adjuntos: any[] = [];
					adjuntos.push({
						archivo: stringFoto,
						tipo: file.type.split('/')[1]
					});

					this.adjuntosTareaService
						.crearAdjuntos(adjuntos, idTarea, this.usuario.id)
						.then(adjuntos => {})
						.catch(error => console.error(error))
				});
		});

		this.obtenerAdjuntos();
	}

	verArchivo(archivo: File){

		// alert("pendiente");
		this.dialog.open(DialogoPreviewComponent, {
			data: {
				local: true,
				tipo: 'png',
				archivo: archivo
			},
			disableClose: false,
			closeOnNavigation: false,
		});

		/*var reader = new FileReader();
        reader.onload = (event: any) => {
            // this.foto = event.target.result;
			window.open(event.target.result, '_blank');
        }
        reader.readAsDataURL(archivo);*/
	}

	eliminarArchivo(archivo: File){
		let start = this.file.findIndex(f => f == archivo);
        this.file.splice(start, 1);
	}

	verAdjunto(ruta: string){
        // var win = window.open(AppConfig.API_BASE_URL + ruta, '_blank');
        // win.focus();
		this.dialog.open(DialogoPreviewComponent, {
			data: {
				local: false,
				tipo: 'png',
				url: AppConfig.API_BASE_URL + ruta
			},
			disableClose: false,
			closeOnNavigation: false,
		});
		// window.open(AppConfig.API_BASE_URL + ruta, '_blank');
	}

	eliminarAdjunto(idAdjunto: string) {
		this.adjuntosTareaService
            .eliminarAdjunto(idAdjunto)
            .then(adjuntos => {
				this.obtenerAdjuntos();
			})
            .catch(error => console.error(error))
	}

	obtenerComentarios() {
		this.comentariosTareaService
            .obtenerComentariosDeTarea(this.tarea.idTarea)
            .then(comentarios => {
				this.comentarios = comentarios;
				this.ordenarComentarios();
			})
            .catch(error => console.error(error))
	}

	ordenarComentarios() {
        this.comentarios.sort((a: Comentario, b: Comentario) => parseInt(a.id) > parseInt(b.id) ? -1 : 1);
    }

	crearComentario() {
		this.comentarioTarea.creador = this.usuario.id;
		this.comentarioTarea.tarea = this.tarea.idTarea;
		this.comentariosTareaService
            .crearComentario(this.comentarioTarea)
            .then(comentario => {
				this.obtenerComentarios();
				this.comentarioTarea = new Comentario();
			})
            .catch(error => console.error(error))
	}

	seleccionarComentario(comentario: Comentario) {
		this.editandoComentario = true;
		this.comentarioTarea = new Comentario();
		this.comentarioTarea.comentario = comentario.comentario;
		this.comentarioTarea.creador = comentario.creador;
		this.comentarioTarea.id = comentario.id;
		this.comentarioTarea.tarea = comentario.tarea;
	}

	editarComentario() {
		this.comentariosTareaService
            .actualizarComentario(this.comentarioTarea)
            .then(comentario => {
				this.comentarioTarea = new Comentario();
				this.editandoComentario = false;
				this.obtenerComentarios()})
            .catch(error => console.error(error))
	}

	cancelarEditarComentario(){
		this.comentarioTarea = new Comentario();
		this.editandoComentario = false;
	}

	eliminarComentario(idComentario: string) {
		this.comentariosTareaService
            .eliminarComentario(idComentario)
            .then(comentario => {
				this.obtenerComentarios()})
            .catch(error => console.error(error))
	}

	validarCamposRequeridos(): boolean {
        let camposLlenos = false;
        if(this.tarea.tipoTarea && 
			this.prioridadTarea && 
			this.tarea.estatusTarea && 
			this.tarea.titulo && 
			this.tarea.descripcion && 
			this.tarea.responsables && 
			this.tarea.responsables.length > 0) {
            camposLlenos = true;
        }

        return camposLlenos;
    }
	
	creado() { this.dialogRef.close('creado'); }
	editado() { this.dialogRef.close('editado'); }
	cerrar() { this.dialogRef.close(); }
}
