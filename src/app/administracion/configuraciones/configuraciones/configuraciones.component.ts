import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { HttpResponse } from '@angular/common/http';
import { Configuracion } from '../../../../model/configuracion';
import { PaginationManager } from '../../../../util/pagination';
import { ConfiguracionesService } from '../../../services/configuraciones.service';
import { UtilService } from '../../../services/util.service';

@Component({
    selector: 'configuraciones-component',
    templateUrl: './configuraciones.component.html'
})
export class ConfiguracionesComponent {

	configuraciones: Configuracion[] = [];
	
	cargando: boolean = false;
	
	seleccion: string[] = [];
	paginacion: PaginationManager = new PaginationManager();
	
	constructor(private router: Router, private configuracionesService: ConfiguracionesService, 
        public utilService: UtilService) {
        if (!this.utilService.validarPermiso(2)) this.router.navigate(['/inicio']);
		this.refrescar();
	}
	
    refrescar() {
        this.seleccion = [];
        this.cargando = true;
        this.configuracionesService
        	.obtenerConfiguraciones()
        	.then(r => {
            	this.configuraciones = r;
            	this.paginacion.setArray(r);
            	this.cargando = false;
        	}).catch(r => this.utilService.manejarError(r))
            .then(() => this.cargando = false);
    }

    eliminar() {
        this.utilService
            .mostrarDialogoSimple(
                "Eliminar " + (this.seleccion.length == 1 ? 'Configuración' : this.seleccion.length + ' Configuraciones'),
                "Está a punto de eliminar a " + (this.seleccion.length == 1 ? '1 Configuración' : this.seleccion.length + " Configuraciones") + ", esta operación es irreversible.",
                "Eliminar",
                "Cancelar",
                'accent')
            .then(result => {
                if (result == 'ok') {
                    this.cargando = true;
                    let promises = [];
                    this.seleccion.forEach(id => promises.push(this.configuracionesService.eliminarConfiguracion(id)));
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
			this.configuraciones.forEach(u => this.seleccion.push(u.id));
        }
    }
	
	estanTodosSeleccionados() { return this.seleccion.length == this.configuraciones.length; }
	
    estaSeleccionado(id: string) { return this.seleccion.find(e => e == id) != null; }

    seleccionar(event: Event, id: string) {
        if ((event.srcElement as HTMLInputElement).checked) {
            if (!this.estaSeleccionado(id)) this.seleccion.push(id); // ADD
        } else {
            if (this.estaSeleccionado(id)) this.seleccion.splice(this.seleccion.indexOf(id), 1); // REMOVE
        }
    }
    
}