import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { HttpResponse } from '@angular/common/http';
import { Ricefw } from '../../../../model/ricefw';
import { RicefwsService } from '../../../services/ricefws.service';
import { UtilService } from '../../../services/util.service';


@Component({
    selector: 'ricefw-component',
    templateUrl: './ricefw.component.html'
})
export class RicefwComponent {

    id: string;
    ricefw: Ricefw = new Ricefw();
    
    cargando: boolean = false;
    creando: boolean = true;

    errores: any = {};
    
    constructor(
        private router: Router,
        private route: ActivatedRoute,
        private ricefwsService: RicefwsService,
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
    
    cancelar() { this.router.navigate(['/administrador/ricefws']); }
    
    refrescar() {
        this.cargando = true;
        this.ricefwsService
        	.obtenerRicefw(this.id)
            .then(ricefw => {
            	this.ricefw = ricefw;
        	}).catch((response: HttpResponse<any>) => {
                this.utilService.mostrarDialogoSimple("Error " + response.status, "" + response);
            }).then(() => this.cargando = false);
    }
        
    crear() {
        this.cargando = true;
        this.ricefwsService
        	.crearRicefw(this.ricefw)
        	.then(ricefw => this.cancelar())
            .catch(error => this.manejarError(error));
    }

    guardar() {
        this.cargando = true;
        this.ricefwsService
        	.actualizarRicefw(this.ricefw)
        	.then(ricefw => this.cancelar())
            .catch(error => this.manejarError(error));
    }

    eliminar() {
        this.utilService
            .mostrarDialogoSimple(
                "Eliminar " + this.ricefw.descripcion,
                "Está a punto de eliminar a " + this.ricefw.descripcion + ", esta operación es irreversible.",
                "Eliminar",
                "Cancelar",
                'accent')
            .then(result => {
                if (result == 'ok') {
                    this.cargando = true;
                    this.ricefwsService
                        .eliminarRicefw(this.id)
                        .then(ricefw => this.cancelar())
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
