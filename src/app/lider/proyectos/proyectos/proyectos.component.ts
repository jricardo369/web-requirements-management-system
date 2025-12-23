import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { HttpResponse } from '@angular/common/http';
import { Proyecto } from '../../../../model/proyecto';
import { PaginationManager } from '../../../../util/pagination';
import { ProyectosService } from '../../../services/proyectos.service';
import { UtilService } from '../../../services/util.service';

@Component({
    selector: 'proyectos-component',
    templateUrl: './proyectos.component.html'
})
export class ProyectosComponent {

    proyectosSinFiltrar: Proyecto[] = [];
    proyectos: Proyecto[] = [];

    cargando: boolean = false;

    seleccion: number[] = [];
    paginacion: PaginationManager = new PaginationManager();

    constructor(private router: Router, private proyectosService: ProyectosService, 
        public utilService: UtilService) {
        if (!this.utilService.validarPermiso(1)) this.router.navigate(['/inicio']);
        this.refrescar();
    }

    refrescar() {
        this.seleccion = [];
        this.cargando = true;
        this.proyectosService
            .obtenerProyectos()
            .then(r => {
                this.proyectosSinFiltrar = r;
                this.proyectos = this.proyectosSinFiltrar.filter(e => true);
                // this.proyectos = r;
                this.proyectos.sort((a, b) => {
                    if (a.nombre < b.nombre) return -1;
                    else if (a.nombre > b.nombre) return +1;
                    else return 0;
                });
                this.paginacion.setArray(r);
                this.cargando = false;
            }).catch(r => console.error(r.text()));
    }

    eliminar() {
        this.utilService
            .mostrarDialogoSimple(
                "Eliminar " + (this.seleccion.length == 1 ? 'Proyecto' : this.seleccion.length + ' Proyectos'),
                "Está a punto de eliminar " + (this.seleccion.length == 1 ? '1 Proyecto' : this.seleccion.length + " Proyectos") + ", esta operación es irreversible.",
                "Eliminar",
                "Cancelar",
                'accent')
            .then(result => {
                if (result == 'ok') {
                    this.cargando = true;
                    let promises = [];
                    this.seleccion.forEach(id => promises.push(this.proyectosService.eliminarProyecto(id)));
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
            this.proyectos.forEach(u => this.seleccion.push(u.id));
        }
    }

    estanTodosSeleccionados() { return this.seleccion.length == this.proyectos.length; }

    estaSeleccionado(id: number) { return this.seleccion.find(e => e == id) != null; }

    seleccionar(event: Event, id: number) {
        if ((event.srcElement as HTMLInputElement).checked) {
            if (!this.estaSeleccionado(id)) this.seleccion.push(id); // ADD
        } else {
            if (this.estaSeleccionado(id)) this.seleccion.splice(this.seleccion.indexOf(id), 1); // REMOVE
        }
    }

    filtrarProyectos(event: any) {
        let filtered = [];
        for (let i = 0; i < this.proyectosSinFiltrar.length; i++) {
            let r = this.proyectosSinFiltrar[i];
            if (('' + r.nombre).toLowerCase().includes(('' + event.target.value).toLowerCase())) filtered.push(r);
        };
        this.proyectos = filtered;
        this.proyectos.sort((a, b) => a.id - b.id);
        this.paginacion.setArray(this.proyectos);
    }

}