import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { HttpResponse } from '@angular/common/http';
import { EstatusLider } from '../../../../model/estatus-lider';
import { EstatusesLiderService } from '../../../services/estatuses-lider.service';
import { UtilService } from '../../../services/util.service';

@Component({
    selector: 'estatus-lider-component',
    templateUrl: './estatus-lider.component.html'
})
export class EstatusLiderComponent {

    id: string;
    estatusLider: EstatusLider = new EstatusLider();
    
    cargando: boolean = false;
    creando: boolean = true;  

    errores: any = {};
    
    constructor(
        private router: Router,
        private route: ActivatedRoute,
        private estatusesLiderService: EstatusesLiderService, 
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
    
    cancelar() { this.router.navigate(['/administrador/estatuses-lider']); }
    
    refrescar() {
        this.cargando = true;
        this.estatusesLiderService
        	.obtenerEstatusLider(this.id)
            .then(estatusLider => {
            	this.estatusLider = estatusLider;
        	}).catch((response: HttpResponse<any>) => {
                this.utilService.mostrarDialogoSimple("Error " + response.status, "" + response);
            }).then(() => this.cargando = false);
    }
        
    crear() {
        this.cargando = true;
        this.estatusesLiderService
        	.crearEstatusLider(this.estatusLider)
        	.then(estatusLider => this.cancelar())
            .catch(error => this.manejarError(error));
    }

    guardar() {
        this.cargando = true;
        this.estatusesLiderService
        	.actualizarEstatusLider(this.estatusLider)
        	.then(estatusLider => this.cancelar())
            .catch(error => this.manejarError(error));
    }

    eliminar() {
        this.utilService
            .mostrarDialogoSimple(
                "Eliminar " + this.estatusLider.descripcion,
                "Está a punto de eliminar a " + this.estatusLider.descripcion + ", esta operación es irreversible.",
                "Eliminar",
                "Cancelar",
                'accent')
            .then(result => {
                if (result == 'ok') {
                    this.cargando = true;
                    this.estatusesLiderService
                        .eliminarEstatusLider(this.id)
                        .then(estatusLider => this.cancelar())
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
	        }catch(ex){
                this.utilService.mostrarDialogoSimple("Error " + response.status, response.body);
	        }
        } else {
            this.utilService.mostrarDialogoSimple("Error " + response.status, response.body);
        }
    }
}
