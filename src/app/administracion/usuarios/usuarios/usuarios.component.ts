import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { HttpResponse } from '@angular/common/http';
import { Usuario } from '../../../../model/usuario';
import { PaginationManager } from '../../../../util/pagination';
// import { PaginationManager } from 'src/app/default/pagination';
import { UsuariosService } from '../../../services/usuarios.service';
import { UtilService } from '../../../services/util.service';
import { SessionService } from './../../../services/session.service';


@Component({
    selector: 'usuarios-component',
    templateUrl: './usuarios.component.html'
})
export class UsuariosComponent {

    usuarios: Usuario[] = [];

    cargando: boolean = false;

    textoMensaje: string = '';
    tituloMensaje: string = '';
    mostrarMensaje: boolean = false;
    mostrarConfirmacionParaEliminar: boolean = false;

    seleccion: number[] = [];
    paginacion: PaginationManager = new PaginationManager();

    constructor(private router: Router, private usuariosService: UsuariosService, 
        public utilService: UtilService) {
        if (!this.utilService.validarPermiso(3)) this.router.navigate(['/inicio']);
        this.refrescar();
    }

    refrescar() {
        this.seleccion = [];
        this.cargando = true;
        this.usuariosService
            .obtenerUsuarios()
            .then(r => {
                this.usuarios = r;
                this.paginacion.setArray(r);
                this.cargando = false;
                this.usuarios.sort((a, b) => a.id - b.id);
            }).catch(r => console.error(r.text()));
    }

    eliminar() {
        this.utilService
            .mostrarDialogoSimple(
                "Eliminar " + (this.seleccion.length == 1 ? 'Usuario' : this.seleccion.length + ' Usuarios'),
                "Está a punto de eliminar a " + (this.seleccion.length == 1 ? '1 Usuario' : this.seleccion.length + " Usuarios") + ", esta operación es irreversible.",
                "Eliminar",
                "Cancelar",
                'accent')
            .then(result => {
                if (result == 'ok') {
                    this.cargando = true;
                    let promises = [];
                    this.seleccion.forEach(id => promises.push(this.usuariosService.eliminarUsuario(id)));
                    Promise
                        .all(promises)
                        .then(results => this.refrescar())
                        .catch(errors => {
                            this.utilService.mostrarDialogoSimple("Errores al eliminar", "Ocurrieron " + errors.length + " errores al eliminar, pruebe eliminarlos en su propia pantalla para averiguar que sucedió");
                        }).then(e => this.cargando = false);
                }
            });
    }

    alternarSeleccion(event: Event) {
        if (this.estanTodosSeleccionados()) this.seleccion = [];
        else {
            this.seleccion = [];
            this.usuarios.forEach(u => this.seleccion.push(u.id));
        }
    }

    estanTodosSeleccionados() { return this.seleccion.length == this.usuarios.length; }

    estaSeleccionado(id: number) { return this.seleccion.find(e => e == id) != null; }

    seleccionar(event: Event, id: number) {
        if ((event.srcElement as HTMLInputElement).checked) {
            if (!this.estaSeleccionado(id)) this.seleccion.push(id); // ADD
        } else {
            if (this.estaSeleccionado(id)) this.seleccion.splice(this.seleccion.indexOf(id), 1); // REMOVE
        }
    }

}