import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { HttpResponse } from '@angular/common/http';
import { Requerimiento } from '../../../../model/requerimiento';
import { PaginationManager } from '../../../../util/pagination';
import { RequerimientosService, Filter } from '../../../services/requerimientos.service';
import { SessionService } from '../../../services/session.service';
import { UtilService } from '../../../services/util.service';


@Component({
    selector: 'requerimientos-component',
    templateUrl: './requerimientos.component.html'
})
export class RequerimientosComponent {

    userRole = '';

    fechaI: string = '';
    fechaF: string = '';
	todayISOString: string = new Date().toISOString();

    anioActual: number = 0;
    anios: number[] = [];
    selected: number[] = [];
    aniosSelectedString: string = "";

    requerimientosSinFiltrar: Requerimiento[] = [];
    requerimientos: Requerimiento[] = [];

    cargando: boolean = false;

    seleccion: number[] = [];
    paginacion: PaginationManager = new PaginationManager();

    totalHoras: number = 0;
    totalRequerimientos: number = 0;

    constructor(
        private router: Router,
        private route: ActivatedRoute,
        public requerimientosService: RequerimientosService,
        private sesionService: SessionService, 
        public utilService: UtilService
    ) {
        this.procesarParametrosDeRuta(route);
        if(this.userRole == "lider") { if (!this.utilService.validarPermiso(1)) this.router.navigate(['/inicio']); }
        else if(this.userRole == "consultor") { if (!this.utilService.validarPermiso(4)) this.router.navigate(['/inicio']); }
        else if(this.userRole == "tester") { if (!this.utilService.validarPermiso(5)) this.router.navigate(['/inicio']); }

        if (localStorage.getItem('filtroReqsFechaF') == null) {
            var fecha = this.todayISOString.split('T', 1);
            localStorage.setItem('filtroReqsFechaF', fecha[0]);
        }

        if (localStorage.getItem('filtroReqsFechaI') == null) {
            var date = new Date(this.todayISOString);
            date.setDate(date.getDate() + (-6)); //fecha una semana atras
            localStorage.setItem('filtroReqsFechaI', ((date.toISOString()).split('T', 1))[0]);
        }
        
		this.fechaF = localStorage.getItem('filtroReqsFechaF');
		this.fechaI = localStorage.getItem('filtroReqsFechaI');
        
        this.sesionService.isSessionValid().then(() => this.refrescar());
        
        let anioActual = new Date().getFullYear();
        this.selected.push(anioActual);
        for (let i = 2015; i <= anioActual; i++) {
            this.anios.push(i);            
        }
        this.anios.sort(function(a, b){return b-a});
        this.selectYear();
    }

    procesarParametrosDeRuta(route: ActivatedRoute) {
        let a = route;
        // a.url.getValue()[0].path
        route.url.subscribe(r => this.userRole = r[0].path);
    }
    
    selectYear() {
        this.aniosSelectedString = "";
        this.selected.sort(function(a, b){return a-b});
		for (let i= 0; i<this.selected.length; i++) {
			this.aniosSelectedString = this.aniosSelectedString + this.selected[i] + ',';
		}
	}

    agregarFiltro() {
        this.requerimientosService.filters.push(new Filter());
    }

    eliminarFiltro(f: Filter) {
        let start = this.requerimientosService.filters.indexOf(f);
        let deleteCount = 1;
        this.requerimientosService.filters.splice(start, deleteCount);
        if (this.requerimientosService.filters.length == 0)
            this.aplicarFiltros();
    }

    limpiarFiltros() {
        this.requerimientosService.filters = [];
        this.aplicarFiltros();
    }

    aplicarFiltros() {
        let filtered = [];
        u: for (let i = 0; i < this.requerimientosSinFiltrar.length; i++) {
            let r = this.requerimientosSinFiltrar[i];
            for (let j = 0; j < this.requerimientosService.filters.length; j++) {
                let f = this.requerimientosService.filters[j];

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
                    case 'proyecto.nombre': v = r.proyecto.nombre; break;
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
        // this.requerimientos.sort((a, b) => parseInt(b.idRequerimiento) - parseInt(a.idRequerimiento));
        this.paginacion.setArray(this.requerimientos);
        this.calcularTotalHoras();
    }

    refrescar() {
        this.seleccion = [];
        this.cargando = true;

        let requerimientosPromise = null;

        if (this.userRole == 'lider') {
            localStorage.setItem('filtroReqsFechaI', this.fechaI);
            localStorage.setItem('filtroReqsFechaF', this.fechaF);
            
            // requerimientosPromise = this.requerimientosService.obtenerRequerimientos(this.aniosSelectedString.substring(0, this.aniosSelectedString.length - 1));
            requerimientosPromise = this.requerimientosService.obtenerRequerimientosPorFiltro(this.fechaI, this.fechaF);
            requerimientosPromise
                .then(r => {
                    this.requerimientosSinFiltrar = r;
                    this.requerimientos = this.requerimientosSinFiltrar.filter(e => true);
                    this.paginacion.setArray(r);
                    this.calcularTotalHoras();
                    this.cargando = false;
                    this.aplicarFiltros();
                })
                .catch(r => this.utilService.manejarError(r));
        }

        if (this.userRole == 'consultor') {
            requerimientosPromise = this.requerimientosService.obtenerRequerimientosDeConsultor(this.sesionService.idConsultor);
            requerimientosPromise
                .then(r => {
                    this.requerimientosSinFiltrar = r;
                    this.requerimientos = this.requerimientosSinFiltrar.filter(e => true);
                    this.paginacion.setArray(r);
                    this.calcularTotalHoras();
                    this.cargando = false;
                    this.aplicarFiltros();
                })
                .catch((r: Response) => {
                    if (r.status == 404) {
                        this.cargando = false;
                        this.utilService.mostrarDialogoSimple("Error " + 404, "No se encontró consultor, si cree que esto es un error verifique con su administrador que su usuario esté asociado a un consultor");
                    } else this.utilService.manejarError(r);
                });
        }

        if (this.userRole == 'tester') {
            requerimientosPromise = this.requerimientosService.obtenerRequerimientosDeTester(this.sesionService.idConsultor, this.aniosSelectedString.substring(0, this.aniosSelectedString.length - 1));
            // requerimientosPromise = this.requerimientosService.obtenerRequerimientosDeTester(this.sesionService.idConsultor, '2021');
            // requerimientosPromise = this.requerimientosService.obtenerRequerimientos('2021');
            requerimientosPromise
                .then(r => {
                    this.requerimientosSinFiltrar = r;
                    this.requerimientos = this.requerimientosSinFiltrar.filter(e => true);
                    this.paginacion.setArray(r);
                    this.calcularTotalHoras();
                    this.cargando = false;
                    this.aplicarFiltros();
                })
                .catch(r => this.utilService.manejarError(r));
        }

        if (requerimientosPromise == null) {
            console.error("sin rol");
            return;
        }



    }

    /*manejarError(response: any) {
        this.cargando = false;
        this.utilService.mostrarDialogoSimple("Error " + response.status, response.body ? response.body : '' + response);
        console.error(response);
    }*/

    eliminar() {
        this.utilService
            .mostrarDialogoSimple(
                "Eliminar " + (this.seleccion.length == 1 ? 'Requerimiento' : this.seleccion.length + ' Requerimientos'),
                "Está a punto de eliminar " + (this.seleccion.length == 1 ? '1 Requerimiento' : this.seleccion.length + " Requerimientos") + ", esta operación es irreversible.",
                "Eliminar",
                "Cancelar",
                'accent')
            .then(result => {
                if (result == 'ok') {
                    this.cargando = true;
                    let promises = [];
                    this.seleccion.forEach(id => promises.push(this.requerimientosService.eliminarRequerimiento(id)));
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
            this.requerimientos.forEach(u => this.seleccion.push(u.id));
        }
    }

    estanTodosSeleccionados() { return this.seleccion.length == this.requerimientos.length; }

    estaSeleccionado(id: number) { return this.seleccion.find(e => e == id) != null; }

    seleccionar(event: Event, id: number) {
        if ((event.srcElement as HTMLInputElement).checked) {
            if (!this.estaSeleccionado(id)) this.seleccion.push(id); // ADD
        } else {
            if (this.estaSeleccionado(id)) this.seleccion.splice(this.seleccion.indexOf(id), 1); // REMOVE
        }
    }

    calcularTotalHoras() {
        this.totalHoras = this.requerimientos.map(e => e.estimadoEnHoras).reduce((a, b) => a + b, 0);
        this.totalRequerimientos = this.requerimientos.length;
    }

    exportarRequerimientos() {
        this.cargando = true;
        if(this.userRole !== "tester"){
            this.requerimientosService.exportarRequerimientos(this.requerimientos)
                .then(response => {
                    console.log(response);
                    var d = new Date();
                    this.saveByteArray("Requerimientos" + "." + d.toLocaleDateString("en-CA", {year:"numeric",month:"2-digit", day:"2-digit"}) + "T" + d.toLocaleTimeString() + ".xlsx", response)
                })
                .catch(r => this.utilService.manejarError(r))
                .then(() => this.cargando = false);
        } else {
            this.requerimientosService.exportarRequerimientosTester(this.requerimientos)
            .then(response => {
                console.log(response);
                var d = new Date();
                this.saveByteArray("RequerimientosTester" + "." + d.toLocaleDateString("en-CA", {year:"numeric",month:"2-digit", day:"2-digit"}) + "T" + d.toLocaleTimeString() + ".xlsx", response)
            })
            .catch(r => this.utilService.manejarError(r))
            .then(() => this.cargando = false);
        }
    }

    saveByteArray(reportName: string, byte: ArrayBuffer) {
        var file = new Blob([byte], {type: 'application/vnd.ms-excel'});
        var fileURL = URL.createObjectURL(file);
        let link: any = window.document.createElement('a');
        link.href = fileURL;
        link.download = reportName;
        link.click();
    }
}