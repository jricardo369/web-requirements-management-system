import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { HttpResponse } from '@angular/common/http';
import { Permiso } from '../../../../model/permiso';
import { PermisosService } from '../../../services/permisos.service';
import { UtilService } from '../../../services/util.service';

@Component({
    selector: 'permiso-component',
    templateUrl: './permiso.component.html'
})
export class PermisoComponent {

    id: number;
    permiso: Permiso = new Permiso();
    
    cargando: boolean = false;
    creando: boolean = true;
    
    constructor(
        private router: Router,
        private route: ActivatedRoute,
        private permisosService: PermisosService,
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
    
    cancelar() { this.router.navigate(['/administrador/permisos']); }
    
    refrescar() {
        this.cargando = true;
        this.permisosService
        	.obtenerPermiso(this.id)
            .then(permiso => {
            	this.permiso = permiso;
        	}).catch((response: HttpResponse<any>) => {
                this.utilService.mostrarDialogoSimple("Error " + response.status, "" + response);
            }).then(() => this.cargando = false);
    }
        
}
