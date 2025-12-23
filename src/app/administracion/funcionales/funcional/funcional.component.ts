import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { HttpResponse } from '@angular/common/http';
import { Funcional } from '../../../../model/funcional';
import { FuncionalesService } from '../../../services/funcionales.service';
import { UtilService } from '../../../services/util.service';

@Component({
    selector: 'funcional-component',
    templateUrl: './funcional.component.html'
})
export class FuncionalComponent {

    id: number;
    funcional: Funcional = new Funcional();

    cargando: boolean = false;
    creando: boolean = true;

    errores: any = {};

    constructor(
        public utilService: UtilService,
        private router: Router,
        private route: ActivatedRoute,
        private funcionalesService: FuncionalesService
    ) {
        if (!this.utilService.validarPermiso(2)) this.router.navigate(['/inicio']);
        this.cargando = true;
        this.procesarParametrosDeRuta(route);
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

    cancelar() { this.router.navigate(['/administrador/funcionales']); }

    refrescar() {
        this.cargando = true;
        this.funcionalesService
            .obtenerFuncional(this.id)
            .then(funcional => {
                this.funcional = funcional;
            }).catch((response: HttpResponse<any>) => {
                this.utilService.mostrarDialogoSimple("Error " + response.status, "" + response);
            }).then(() => this.cargando = false);
    }

    crear() {
        this.cargando = true;
        this.funcionalesService
            .crearFuncional(this.funcional)
            .then(funcional => this.cancelar())
            .catch(error => this.manejarError(error));
    }

    guardar() {
        this.cargando = true;
        this.funcionalesService
            .actualizarFuncional(this.funcional)
            .then(funcional => this.cancelar())
            .catch(error => this.manejarError(error));
    }

    eliminar() {
        this.utilService
            .mostrarDialogoSimple(
                "Eliminar " + this.funcional.nombre,
                "Está a punto de eliminar a " + this.funcional.nombre + ", esta operación es irreversible.",
                "Eliminar",
                "Cancelar",
                'accent')
            .then(result => {
                if (result == 'ok') {
                    this.cargando = true;
                    this.funcionalesService
                        .eliminarFuncional(this.id)
                        .then(funcional => this.cancelar())
                        .catch(error => this.manejarError(error))
                        .then(() => this.cargando = false);
                }
            });
    }

    manejarError(response: HttpResponse<any>) {
        this.cargando = false;
        if (response.status == 409) {
            let json = response.body;
            this.utilService.mostrarDialogoSimple(json.error, json.descripcion);
            this.errores = json.errores;
        } else this.utilService.manejarError(response);
    }

    
}
