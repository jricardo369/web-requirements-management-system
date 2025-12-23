import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { HttpResponse } from '@angular/common/http';
import { Ricefw } from '../../../../model/ricefw';
import { PaginationManager } from '../../../../util/pagination';
import { RicefwsService } from '../../../services/ricefws.service';
import { UtilService } from '../../../services/util.service';

@Component({
    selector: 'ricefws-component',
    templateUrl: './ricefws.component.html'
})
export class RicefwsComponent {

	ricefws: Ricefw[] = [];
	
	cargando: boolean = false;
	
	seleccion: string[] = [];
	paginacion: PaginationManager = new PaginationManager();
	
	constructor(private router: Router, private ricefwsService: RicefwsService, 
        public utilService: UtilService) {
        if (!this.utilService.validarPermiso(2)) this.router.navigate(['/inicio']);
		this.refrescar();
	}
	
    refrescar() {
        this.seleccion = [];
        this.cargando = true;
        this.ricefwsService
        	.obtenerRicefws()
        	.then(r => {
            	this.ricefws = r;
            	this.paginacion.setArray(r);
            	this.cargando = false;
        	}).catch(r => console.error(r.text()));
    }

    eliminar() {
        this.utilService
            .mostrarDialogoSimple(
                "Eliminar " + (this.seleccion.length == 1 ? 'Ricefw' : this.seleccion.length + ' Ricefws'),
                "Está a punto de eliminar " + (this.seleccion.length == 1 ? '1 Ricefw' : this.seleccion.length + " Ricefws") + ", esta operación es irreversible.",
                "Eliminar",
                "Cancelar",
                'accent')
            .then(result => {
                if (result == 'ok') {
                    this.cargando = true;
                    let promises = [];
                    this.seleccion.forEach(id => promises.push(this.ricefwsService.eliminarRicefw(id)));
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
			this.ricefws.forEach(u => this.seleccion.push(u.id));
        }
    }
	
	estanTodosSeleccionados() { return this.seleccion.length == this.ricefws.length; }
	
    estaSeleccionado(id: string) { return this.seleccion.find(e => e == id) != null; }

    seleccionar(event: Event, id: string) {
        if ((event.srcElement as HTMLInputElement).checked) {
            if (!this.estaSeleccionado(id)) this.seleccion.push(id); // ADD
        } else {
            if (this.estaSeleccionado(id)) this.seleccion.splice(this.seleccion.indexOf(id), 1); // REMOVE
        }
    }
    
}