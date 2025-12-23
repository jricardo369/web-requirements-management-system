import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { HttpResponse } from '@angular/common/http';
import { EstatusLider } from '../../../../model/estatus-lider';
import { PaginationManager } from '../../../../util/pagination';
import { EstatusesLiderService } from '../../../services/estatuses-lider.service';
import { UtilService } from '../../../services/util.service';

@Component({
    selector: 'estatuses-lider-component',
    templateUrl: './estatuses-lider.component.html'
})
export class EstatusesLiderComponent {

	estatusesLider: EstatusLider[] = [];
	
	cargando: boolean = false;
	
	seleccion: string[] = [];
	paginacion: PaginationManager = new PaginationManager();
	
	constructor(private router: Router, private estatusesLiderService: EstatusesLiderService, 
        public utilService: UtilService) {
        if (!this.utilService.validarPermiso(2)) this.router.navigate(['/inicio']);
		this.refrescar();
	}
	
    refrescar() {
        this.seleccion = [];
        this.cargando = true;
        this.estatusesLiderService
        	.obtenerEstatusesLider()
        	.then(r => {
            	this.estatusesLider = r;
            	this.paginacion.setArray(r);
            	this.cargando = false;
        	}).catch(r => console.error(r.text()));
    }

    eliminar() {
        this.utilService
            .mostrarDialogoSimple(
                "Eliminar " + this.seleccion.length + ' Estatus lider',
                "Está a punto de eliminar a " + this.seleccion.length + " Estatus lider" + ", esta operación es irreversible.",
                "Eliminar",
                "Cancelar",
                'accent')
            .then(result => {
                if (result == 'ok') {
                    this.cargando = true;
                    let promises = [];
                    this.seleccion.forEach(id => promises.push(this.estatusesLiderService.eliminarEstatusLider(id)));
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
			this.estatusesLider.forEach(u => this.seleccion.push(u.id));
        }
    }
	
	estanTodosSeleccionados() { return this.seleccion.length == this.estatusesLider.length; }
	
    estaSeleccionado(id: string) { return this.seleccion.find(e => e == id) != null; }

    seleccionar(event: Event, id: string) {
        if ((event.srcElement as HTMLInputElement).checked) {
            if (!this.estaSeleccionado(id)) this.seleccion.push(id); // ADD
        } else {
            if (this.estaSeleccionado(id)) this.seleccion.splice(this.seleccion.indexOf(id), 1); // REMOVE
        }
    }
    
}