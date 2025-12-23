import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { HttpResponse } from '@angular/common/http';

import { Requerimiento } from '../../../model/requerimiento';
import { RequerimientosService } from '../../services/requerimientos.service';
import { UtilService } from '../../services/util.service';

class Resumen {
    
    year: number;
    month: number;
    atendidos: number;
    horasEstimadas: number;

    montName() {
        switch (this.month) {
            case 1: return 'Enero';
            case 2: return 'Febrero';
            case 3: return 'Marzo';
            case 4: return 'Abril';
            case 5: return 'Mayo';
            case 6: return 'Junio';
            case 7: return 'Julio';
            case 8: return 'Agosto';
            case 9: return 'Septiembre';
            case 10: return 'Octubre';
            case 11: return 'Noviembre';
            case 12: return 'Diciembre';
            default: return 'Error';
        }
    }

}

class ResumenHorasXProyecto {

    proyecto: string;
    horasEstimadas: number;

}

@Component({
    selector: 'reportes-component',
    templateUrl: './reportes.component.html'
})
export class ReportesComponent {

    fechaI: string = '';
    fechaF: string = '';
	todayISOString: string = new Date().toISOString();

    anioActual: number = 0;
    anios: number[] = [];
    selected: number[] = [];
    aniosSelectedString: string = "";

    tab: number = 1;
    cargando: boolean = false;

    requerimientos: Requerimiento[];

    resumenDeRequerimientosAtendidos: Resumen[];
    resumenHorasXProyecto: ResumenHorasXProyecto[];

    constructor(
        private router: Router,
        private requerimientosService: RequerimientosService, 
        public utilService: UtilService) {
        if (!this.utilService.validarPermiso(1)) this.router.navigate(['/inicio']);
        this.refrescar();

        let anioActual = new Date().getFullYear();
        this.selected.push(anioActual);
        for (let i = 2015; i <= anioActual; i++) {
            this.anios.push(i);            
        }
        this.anios.sort(function(a, b){return b-a});
        this.selectYear();

        var fecha = this.todayISOString.split('T', 1);
        this.fechaF = fecha[0];

        var date = new Date(this.todayISOString);
        date.setDate(date.getDate() + (-6)); //fecha una semana atras
        this.fechaI = ((date.toISOString()).split('T', 1))[0];
        this.obtenerResumenHorasXProyecto();
    }

    selectYear() {
        this.aniosSelectedString = "";
        this.selected.sort(function(a, b){return a-b});
		for (let i= 0; i<this.selected.length; i++) {
			this.aniosSelectedString = this.aniosSelectedString + this.selected[i] + ',';
		}
	}

    refrescar() {
        switch (this.tab) {
            case 1: //Resumen por Mes
                this.obtenerResumenXMes();
                break;
            case 2: //Resumen por Proyecto
                this.obtenerResumenHorasXProyecto();
                break;
            
            default:
                break;
        }
    }

    obtenerResumenXMes() {
        this.cargando = true;
        this.requerimientosService
            .obtenerRequerimientos(this.aniosSelectedString.substring(0, this.aniosSelectedString.length - 1))
            .then(r => {
                this.requerimientos = r;

                let m: Resumen[] = this.resumenDeRequerimientosAtendidos = [];
                this.requerimientos.forEach(e => {
                    
                    let year = Number.parseInt(('' + e.fechaInicio).substr(0, 4));
                    let month = Number.parseInt(('' + e.fechaInicio).substr(5, 2));
                    let record = m.find(i => i.year == year && i.month == month);
                    
                    if (!record) {
                        record = new Resumen();
                        record.year = year;
                        record.month = month;
                        record.atendidos = 0;
                        record.horasEstimadas = 0;
                        m.push(record);
                    }

                    record.atendidos++;
                    record.horasEstimadas += e.estimadoEnHoras;
                });
                m.sort((a, b) => {
                    let ta = a.year * 100 + a.month;
                    let tb = b.year * 100 + b.month;
                    return tb - ta;
                });
            })
            .catch(r => this.manejarError(r))
            .then(() => this.cargando = false);
    }

    obtenerResumenHorasXProyecto() {
        this.cargando = true;
        this.requerimientosService
            .obtenerRequerimientosPorProyecto(this.fechaI, this.fechaF)
            .then(r => {
                this.resumenHorasXProyecto = r;
            })
            .catch(r => this.manejarError(r))
            .then(() => this.cargando = false);
    }

    manejarError(response: any) {
        this.cargando = false;
        this.utilService.mostrarDialogoSimple("Error " + response.status, response.statusText);
    }

}