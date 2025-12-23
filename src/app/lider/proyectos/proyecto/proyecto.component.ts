import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { HttpResponse } from '@angular/common/http';
import { Proyecto } from '../../../../model/proyecto';
import { PaginationManager } from '../../../../util/pagination';
import { ProyectosService } from '../../../services/proyectos.service';
import { UtilService } from '../../../services/util.service';
import { Requerimiento } from '../../../../model/requerimiento';
import { Location } from '@angular/common';

export class Filter {
    campo: string = 'proyecto.nombre';
    operador = 'startsWith';
    valor = null;
}

@Component({
    selector: 'proyecto-component',
    templateUrl: './proyecto.component.html'
})
export class ProyectoComponent {

    id: number;
    proyecto: Proyecto = new Proyecto();

    cargando: boolean = false;
    creando: boolean = true;

    errores: any = {};

    paginacionRequerimientos: PaginationManager = new PaginationManager();

    totalHoras: number = 0;
    totalRequerimientos: number = 0;

    requerimientos: Requerimiento[] = [];
    requerimientosSinFiltrar: Requerimiento[] = [];
    requerimientosFilters: Filter[] = [];

    constructor(
        private router: Router,
        private route: ActivatedRoute,
        public proyectosService: ProyectosService,
        public utilService: UtilService,
        private location: Location
    ) {
        if (!this.utilService.validarPermiso(1)) this.router.navigate(['/inicio']);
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

    cancelar() { /*this.router.navigate(['/lider/proyectos']);*/ this.location.back(); }

    agregarFiltro() {
        this.requerimientosFilters.push(new Filter());
    }

    eliminarFiltro(f: Filter) {
        let start = this.requerimientosFilters.indexOf(f);
        let deleteCount = 1;
        this.requerimientosFilters.splice(start, deleteCount);
        if (this.requerimientosFilters.length == 0)
            this.aplicarFiltros();
    }

    limpiarFiltros() {
        this.requerimientosFilters = [];
        this.aplicarFiltros();
    }

    aplicarFiltros() {
        let filtered = [];
        u: for (let i = 0; i < this.requerimientosSinFiltrar.length; i++) {
            let r = this.requerimientosSinFiltrar[i];
            for (let j = 0; j < this.requerimientosFilters.length; j++) {
                let f = this.requerimientosFilters[j];

                // PARCHE PARA LOS CONSULTORES
                if (f.campo == 'consultor.nombre') {
                    for (let i = 0; i < r.consultores.length; i++) {
                        let v = r.consultores[i].nombre;
                        let continue_u = false;
                        switch (f.operador) {
                            case "!=": if (v != f.valor) continue_u = true; break;
                            case "==": if (v == f.valor) continue_u = true; break;
                            case ">=": if (v >= f.valor) continue_u = true; break;
                            case "<=": if (v <= f.valor) continue_u = true; break;
                            case ">": if (v > f.valor) continue_u = true; break;
                            case "<": if (v < f.valor) continue_u = true; break;
                            case "startsWith": if (('' + v).toLowerCase().startsWith(('' + f.valor).toLowerCase())) continue_u = true; break;
                            case "endsWith": if (('' + v).toLowerCase().endsWith(('' + f.valor).toLowerCase())) continue_u = true; break;
                            case "includes": if (('' + v).toLowerCase().includes(('' + f.valor).toLowerCase())) continue_u = true; break;
                        }
                        if (continue_u) {
                            filtered.push(r);
                        }
                    }
                    continue u;
                }

                let v = null;

                switch (f.campo) {
                    case 'id': v = r.id; break;
                    case 'idRequerimiento': v = r.idRequerimiento; break;
                    case 'idProyecto': v = r.idProyecto; break;
                    case 'descripcion': v = r.descripcion; break;
                    case 'ricefw.descripcion': v = r.ricefw.descripcion; break;
                    case 'estatus.descripcion': v = r.estatus.descripcion; break;
                    case 'estatusLider.descripcion': v = r.estatusLider.descripcion; break;
                    case 'fechaInicio': v = r.fechaInicio; break;
                    case 'fechaFin': v = r.fechaFin; break;
                    case 'estimadoEnHoras': v = r.estimadoEnHoras; break;
                    case 'costoPorHora': v = r.costoPorHora; break;
                }

                switch (f.operador) {
                    case "!=": if (!(v != f.valor)) continue u; break;
                    case "==": if (!(v == f.valor)) continue u; break;
                    case ">=": if (!(v >= f.valor)) continue u; break;
                    case "<=": if (!(v <= f.valor)) continue u; break;
                    case ">": if (!(v > f.valor)) continue u; break;
                    case "<": if (!(v < f.valor)) continue u; break;
                    case "startsWith": if (!(('' + v).toLowerCase().startsWith(('' + f.valor).toLowerCase()))) continue u; break;
                    case "endsWith": if (!(('' + v).toLowerCase().endsWith(('' + f.valor).toLowerCase()))) continue u; break;
                    case "includes": if (!(('' + v).toLowerCase().includes(('' + f.valor).toLowerCase()))) continue u; break;
                }

            }
            filtered.push(r);
        };
        this.requerimientos = filtered;
        this.requerimientos.sort((a, b) => b.id - a.id);
        this.paginacionRequerimientos.setArray(this.requerimientos);
        this.calcularTotalHoras();
    }

    refrescar() {
        this.cargando = true;
        this.proyectosService
            .obtenerProyecto(this.id)
            .then(proyecto => {
                this.proyecto = proyecto;
                this.requerimientosSinFiltrar = this.proyecto.requerimientos;
                this.requerimientos = this.requerimientosSinFiltrar.filter(e => true);
                this.paginacionRequerimientos.setArray(this.requerimientos);
                this.calcularTotalHoras();
            })
            .catch(error => this.manejarError(error))
            .then(() => this.cargando = false);
    }

    crear() {
        this.cargando = true;
        this.proyectosService
            .crearProyecto(this.proyecto)
            .then(proyecto => this.cancelar())
            .catch(error => this.manejarError(error))
            .then(() => this.cargando = false);
    }

    guardar() {
        this.cargando = true;
        this.proyectosService
            .actualizarProyecto(this.proyecto)
            .then(proyecto => this.cancelar())
            .catch(error => this.manejarError(error))
            .then(() => this.cargando = false);
    }

    eliminar() {
        this.utilService
            .mostrarDialogoSimple(
                "Eliminar " + this.proyecto.nombre,
                "Está a punto de eliminar a " + this.proyecto.nombre + ", esta operación es irreversible.",
                "Eliminar",
                "Cancelar",
                'accent')
            .then(result => {
                if (result == 'ok') {
                    this.cargando = true;
                    this.proyectosService
                        .eliminarProyecto(this.id)
                        .then(proyecto => this.cancelar())
                        .catch(error => this.manejarError(error))
                        .then(() => this.cargando = false);
                }
            });
    }

    manejarError(err: any) {
        this.cargando = false;
        if (err.status == 409) {
            let json = err.body;
            this.utilService.mostrarDialogoSimple(json.error, json.descripcion);
            this.errores = json.errores;
        } else this.utilService.manejarError(err);
    }

    calcularTotalHoras() {
        this.totalHoras = this.requerimientos.map(e => e.estimadoEnHoras).reduce((a, b) => a + b, 0);
        this.totalRequerimientos = this.requerimientos.length;
    }
}
