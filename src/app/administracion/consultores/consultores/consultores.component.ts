import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { HttpResponse } from '@angular/common/http';
import { Consultor } from '../../../../model/consultor';
import { PaginationManager } from '../../../../util/pagination';
import { ConsultoresService } from '../../../services/consultores.service';
import { UtilService } from '../../../services/util.service';

@Component({
    selector: 'consultores-component',
    templateUrl: './consultores.component.html'
})
export class ConsultoresComponent {

	consultores: Consultor[] = [];
	
	cargando: boolean = false;
	
	seleccion: number[] = [];
	paginacion: PaginationManager = new PaginationManager();
	
	constructor(private router: Router, private consultoresService: ConsultoresService, 
        public utilService: UtilService) {
        if (!this.utilService.validarPermiso(2)) this.router.navigate(['/inicio']);
		this.refrescar();
	}
	
    refrescar() {
        this.seleccion = [];
        this.cargando = true;
        this.consultoresService
        	.obtenerConsultores('true')
        	.then(r => {
            	this.consultores = r;
            	this.paginacion.setArray(r);
            	this.cargando = false;
        	}).catch(r => console.error(r.text()));
    }

    eliminar() {
        this.utilService
            .mostrarDialogoSimple(
                "Eliminar " + (this.seleccion.length == 1 ? 'Consultor' : this.seleccion.length + ' Consultores'),
                "Está a punto de eliminar a " + (this.seleccion.length == 1 ? '1 Consultor' : this.seleccion.length + " Consultores") + ", esta operación es irreversible.",
                "Eliminar",
                "Cancelar",
                'accent')
            .then(result => {
                if (result == 'ok') {
                    this.cargando = true;
                    let promises = [];
                    this.seleccion.forEach(id => promises.push(this.consultoresService.eliminarConsultor(id)));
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
			this.consultores.forEach(u => this.seleccion.push(u.id));
        }
    }
	
	estanTodosSeleccionados() { return this.seleccion.length == this.consultores.length; }
	
    estaSeleccionado(id: number) { return this.seleccion.find(e => e == id) != null; }

    seleccionar(event: Event, id: number) {
        if ((event.srcElement as HTMLInputElement).checked) {
            if (!this.estaSeleccionado(id)) this.seleccion.push(id); // ADD
        } else {
            if (this.estaSeleccionado(id)) this.seleccion.splice(this.seleccion.indexOf(id), 1); // REMOVE
        }
    }
    
}