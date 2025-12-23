import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { HttpResponse } from '@angular/common/http';
import { Consultor } from '../../../../model/consultor';
import { ConsultoresService } from '../../../services/consultores.service';
import { UtilService } from '../../../services/util.service';


@Component({
    selector: 'consultor-component',
    templateUrl: './consultor.component.html'
})
export class ConsultorComponent {

    id: number;
    consultor: Consultor = new Consultor();
    
    cargando: boolean = false;
    creando: boolean = true;

    errores: any = {};
    
    constructor(
        private router: Router,
        private route: ActivatedRoute,
        private consultoresService: ConsultoresService, 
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
    
    cancelar() { this.router.navigate(['/administrador/consultores']); }
    
    refrescar() {
        this.cargando = true;
        this.consultoresService
            .obtenerConsultor(this.id)
            .then(consultor => {
                this.consultor = consultor;
            }).catch((response: HttpResponse<any>) => {
                this.utilService.mostrarDialogoSimple("Error " + response.status, "" + response);
            }).then(() => this.cargando = false);
    }
        
    crear() {
        this.cargando = true;
        this.consultoresService
        	.crearConsultor(this.consultor)
        	.then(consultor => this.cancelar())
            .catch(error => this.manejarError(error));
    }

    guardar() {
        this.cargando = true;
        this.consultoresService
        	.actualizarConsultor(this.consultor)
        	.then(consultor => this.cancelar())
            .catch(error => this.manejarError(error));
    }

    eliminar() {
        this.utilService
            .mostrarDialogoSimple(
                "Eliminar a " + this.consultor.nombre,
                "Está a punto de eliminar a " + this.consultor.nombre + ", esta operación es irreversible.",
                "Eliminar",
                "Cancelar",
                'accent')
            .then(result => {
                if (result == 'ok') {
                    this.cargando = true;
                    this.consultoresService
                        .eliminarConsultor(this.id)
                        .then(consultor => this.cancelar())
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
