import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { HttpResponse } from '@angular/common/http';
import { Funcional } from '../../../../model/funcional';
import { PaginationManager } from '../../../../util/pagination';
import { FuncionalesService } from '../../../services/funcionales.service';
import { UtilService } from '../../../services/util.service';

@Component({
    selector: 'funcionales-component',
    templateUrl: './funcionales.component.html'
})
export class FuncionalesComponent {

    funcionales: Funcional[] = [];

    cargando: boolean = false;

    textoMensaje: string = '';
    tituloMensaje: string = '';
    mostrarMensaje: boolean = false;
    mostrarConfirmacionParaEliminar: boolean = false;

    seleccion: number[] = [];
    paginacion: PaginationManager = new PaginationManager();

    constructor(
        private router: Router,
        private funcionalesService: FuncionalesService,
        public utilService: UtilService
    ) {
        if (!this.utilService.validarPermiso(2)) this.router.navigate(['/inicio']);
        this.refrescar();
    }

    refrescar() {
        this.seleccion = [];
        this.cargando = true;
        this.funcionalesService
            .obtenerFuncionales(true)
            .then(r => {
                this.funcionales = r;
                this.paginacion.setArray(r);
            })
            .catch(err => this.utilService.manejarError(err))
            .then(() => this.cargando = false);
    }

    eliminar() {

        this.utilService
            .mostrarDialogoSimple(
                "Eliminar " + (this.seleccion.length == 1 ? 'Funcional' : this.seleccion.length + ' Funcionales'),
                "Está a punto de eliminar " + (this.seleccion.length == 1 ? '1 Funcional' : this.seleccion.length + ' Funcionales') + ", esta operación es irreversible",
                "Eliminar " + (this.seleccion.length == 1 ? 'Funcional' : this.seleccion.length + ' Funcionales'),
                "Cancelar")
            .then(e => {
                if (e != "ok") return;
                this.cargando = true;
                let promises = this.seleccion.map(id => this.funcionalesService.eliminarFuncional(id));
                Promise
                    .all(promises)
                    .then(results => { })
                    .catch(error => {
                        this.utilService.mostrarDialogoSimple(
                            "Errores al eliminar",
                            "Ocurrió un error al intentar eliminar al menos uno de los funcionales (" + error.error + "), pruebe eliminarlos en su propia pantalla para averiguar que sucedió");
                    }).then(e => {
                        this.refrescar();
                        this.cargando = false;
                    });
            })
    }

    alternarSeleccion(event: Event) {
        if (this.estanTodosSeleccionados()) this.seleccion = [];
        else {
            this.seleccion = [];
            this.funcionales.forEach(u => this.seleccion.push(u.id));
        }
    }

    estanTodosSeleccionados() { return this.seleccion.length == this.funcionales.length; }

    estaSeleccionado(id: number) { return this.seleccion.find(e => e == id) != null; }

    seleccionar(event: Event, id: number) {
        if ((event.srcElement as HTMLInputElement).checked) {
            if (!this.estaSeleccionado(id)) this.seleccion.push(id); // ADD
        } else {
            if (this.estaSeleccionado(id)) this.seleccion.splice(this.seleccion.indexOf(id), 1); // REMOVE
        }
    }

}