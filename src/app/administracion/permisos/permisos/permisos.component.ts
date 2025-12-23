import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { HttpResponse } from '@angular/common/http';
import { Permiso } from '../../../../model/permiso';
import { PaginationManager } from '../../../../util/pagination';
import { PermisosService } from '../../../services/permisos.service';
import { UtilService } from '../../../services/util.service';

@Component({
    selector: 'permisos-component',
    templateUrl: './permisos.component.html'
})
export class PermisosComponent {

	permisos: Permiso[] = [];
	
	cargando: boolean = false;
    
    textoMensaje: string = '';
    tituloMensaje: string = '';
    mostrarMensaje: boolean = false;
    mostrarConfirmacionParaEliminar: boolean = false;
	
	seleccion: number[] = [];
	paginacion: PaginationManager = new PaginationManager();
	
	constructor(private router: Router, private permisosService: PermisosService, 
        public utilService: UtilService) {
		if (!this.utilService.validarPermiso(2)) this.router.navigate(['/inicio']);
		this.refrescar();
	}
	
    refrescar() {
        this.seleccion = [];
        this.cargando = true;
        this.permisosService
        	.obtenerPermisos()
        	.then(r => {
            	this.permisos = r;
            	this.paginacion.setArray(r);
            	this.cargando = false;
        	}).catch(r => console.error(r.text()));
    }

}