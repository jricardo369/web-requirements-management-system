import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { HttpResponse } from '@angular/common/http';
import { Estatus } from '../../../../model/estatus';
import { EstatusesService } from '../../../services/estatuses.service';
import { UtilService } from '../../../services/util.service';


@Component({
    selector: 'estatus-component',
    templateUrl: './estatus.component.html'
})
export class EstatusComponent {

    id: string;
    estatus: Estatus = new Estatus();
    
    cargando: boolean = false;
    creando: boolean = true;   

    errores: any = {};
    
    constructor(
        private router: Router,
        private route: ActivatedRoute,
        private estatusesService: EstatusesService,
        public utilService: UtilService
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
    
    cancelar() { this.router.navigate(['/administrador/estatuses']); }
    
    refrescar() {
        this.cargando = true;
        this.estatusesService
        	.obtenerEstatus(this.id)
            .then(estatus => {
            	this.estatus = estatus;
        	}).catch((response: HttpResponse<any>) => {
                this.utilService.mostrarDialogoSimple("Error " + response.status, "" + response);
            }).then(() => this.cargando = false);
    }
        
    crear() {
        this.cargando = true;
        this.estatusesService
        	.crearEstatus(this.estatus)
        	.then(estatus => this.cancelar())
            .catch(error => this.manejarError(error));
    }

    guardar() {
        this.cargando = true;
        this.estatusesService
        	.actualizarEstatus(this.estatus)
        	.then(estatus => this.cancelar())
            .catch(error => this.manejarError(error));
    }

    eliminar() {
    	this.utilService
            .mostrarDialogoSimple(
                "Eliminar " + this.estatus.descripcion,
                "Está a punto de eliminar a " + this.estatus.descripcion + ", esta operación es irreversible.",
                "Eliminar",
                "Cancelar",
                'accent')
            .then(result => {
                if (result == 'ok') {
                    this.cargando = true;
                    this.estatusesService
                        .eliminarEstatus(this.id)
                        .then(estatus => this.cancelar())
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
        } else {
            this.utilService.mostrarDialogoSimple("Error " + response.status, response.statusText);
        }
    }
}
