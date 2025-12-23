import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { HttpResponse } from '@angular/common/http';
import { Usuario } from '../../../../model/usuario';
import { Consultor } from '../../../../model/consultor';
import { Permiso } from '../../../../model/permiso';
import { UsuariosService } from '../../../services/usuarios.service';
import { ConsultoresService } from '../../../services/consultores.service';
import { PermisosService } from '../../../services/permisos.service';
import { UtilService } from '../../../services/util.service';


@Component({
    selector: 'usuario-component',
    templateUrl: './usuario.component.html'
})
export class UsuarioComponent {

    id: number;
    usuario: Usuario = new Usuario();
    consultores: Consultor[] = [];
    permisos: Permiso[] = [];

    cargando: boolean = false;
    creando: boolean = true;

    errores: any = {};

    constructor(
        private router: Router,
        private route: ActivatedRoute,
        private usuariosService: UsuariosService,
        private consultoresService: ConsultoresService,
        private permisosService: PermisosService,
        public utilService: UtilService
    ) {
        if (!this.utilService.validarPermiso(3)) this.router.navigate(['/inicio']);
        this.cargando = true;
        this.usuario.consultor = new Consultor();
        Promise.all([
            this.consultoresService.obtenerConsultores(),
            this.permisosService.obtenerPermisos(),
        ]).then((results: any) => {
            let index = 0;
            this.consultores = results[index++];
            this.permisos = results[index++];
            this.consultores.push(new Consultor());
        }).catch(error => console.error(error))
            .then(e => this.procesarParametrosDeRuta(route));
    }

    procesarParametrosDeRuta(route: ActivatedRoute) {
        route.params.subscribe(params => {
            if (params['id'] != 'crear-nuevo') {
                this.creando = false;
                this.id = params['id'];
                this.refrescar();
            } else this.cargando = false;
        });
    }

    cancelar() { this.router.navigate(['/administrador/usuarios']); }

    refrescar() {
        this.cargando = true;
        this.usuariosService
            .obtenerUsuario(this.id)
            .then(usuario => {
                this.usuario = usuario;
                if (this.usuario.consultor)
                    this.usuario.consultor = this.consultores.find(c => c.id == this.usuario.consultor.id);
            }).catch((response: HttpResponse<any>) => {
                this.utilService.mostrarDialogoSimple("Error " + response.status, "" + response);
            }).then(() => this.cargando = false);
    }

    crear() {
        this.cargando = true;
        this.usuariosService
            .crearUsuario(this.usuario)
            .then(usuario => this.cancelar())
            .catch(error => this.manejarError(error));
    }

    guardar() {
        this.cargando = true;
        this.usuariosService
            .actualizarUsuario(this.usuario)
            .then(usuario => this.cancelar())
            .catch(error => this.manejarError(error));
    }

    eliminar() {
        this.utilService
            .mostrarDialogoSimple(
                "Eliminar " + this.usuario.nombre,
                "Está a punto de eliminar a " + this.usuario.nombre + ", esta operación es irreversible.",
                "Eliminar",
                "Cancelar",
                'accent')
            .then(result => {
                if (result == 'ok') {
                    this.cargando = true;
                    this.usuariosService
                        .eliminarUsuario(this.id)
                        .then(usuario => this.cancelar())
                        .catch(error => this.manejarError(error))
                        .then(() => this.cargando = false);
                }
            });
    }

    manejarError(response: HttpResponse<any>) {
        this.cargando = false;
        if (response.status == 409) {
            try {
                let json = response.body;
                this.utilService.mostrarDialogoSimple(json.error, json.descripcion);
                this.errores = json.errores;
            } catch (ex) {
                this.utilService.mostrarDialogoSimple("Error " + response.status, response.body);
            }
        } else {
            this.utilService.mostrarDialogoSimple("Error " + response.status, response.body);
        }
    }

    agregarPermiso() {
        if (!this.usuario.permisos) this.usuario.permisos = [];
        let p = new Permiso();
        p.id = this.permisos[0].id;
        this.usuario.permisos.push(p);
    }

    removerPermiso(e: Permiso) {
        let start = this.usuario.permisos.findIndex(f => f == e);
        this.usuario.permisos.splice(start, 1);
    }
}
