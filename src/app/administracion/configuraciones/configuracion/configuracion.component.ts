import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { HttpResponse } from '@angular/common/http';
import { Configuracion } from '../../../../model/configuracion';
import { ConfiguracionesService } from '../../../services/configuraciones.service';
import { UtilService } from '../../../services/util.service';


@Component({
    selector: 'configuracion-component',
    templateUrl: './configuracion.component.html'
})
export class ConfiguracionComponent {

    id: string;
    configuracion: Configuracion = new Configuracion();
    
    cargando: boolean = false;
    creando: boolean = true;

    errores: any = {};
    
    constructor(
        private router: Router,
        private route: ActivatedRoute,
        private configuracionesService: ConfiguracionesService, 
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
    
    cancelar() { this.router.navigate(['/administrador/configuraciones']); }
    
    refrescar() {
        this.cargando = true;
        this.configuracionesService
        	.obtenerConfiguracion(this.id)
            .then(configuracion => {
            	this.configuracion = configuracion;
        	}).catch((response: HttpResponse<any>) => {
                this.utilService.mostrarDialogoSimple("Error " + response.status, "" + response);
            }).then(() => this.cargando = false);
    }
        
    crear() {
        this.cargando = true;
        this.configuracionesService
        	.crearConfiguracion(this.configuracion)
        	.then(configuracion => this.cancelar())
            .catch(error => this.manejarError(error))
            .then(() => this.cargando = false);
    }

    guardar() {
        this.cargando = true;
        this.configuracionesService
        	.actualizarConfiguracion(this.configuracion)
        	.then(configuracion => this.cancelar())
            .catch(error => this.manejarError(error))
            .then(() => this.cargando = false);
    }

    eliminar() {
        this.utilService
            .mostrarDialogoSimple(
                "Eliminar " + this.configuracion.id,
                "Está a punto de eliminar a " + this.configuracion.id + ", esta operación es irreversible.",
                "Eliminar",
                "Cancelar",
                'accent')
            .then(result => {
                if (result == 'ok') {
                    this.cargando = true;
                    this.configuracionesService
                        .eliminarConfiguracion(this.id)
                        .then(configuracion => this.cancelar())
                        .catch(error => this.manejarError(error))
                        .then(() => this.cargando = false);
                }
            });
    }
    
    manejarError(response: HttpResponse<any>) {
        if (response.status == 409) {
            let json = response.body;
            this.utilService.mostrarDialogoSimple(json.error, json.descripcion);
            this.errores = json.errores;
        } else {
            this.utilService.mostrarDialogoSimple("Error " + response.status, response.statusText);
        }
    }
}
