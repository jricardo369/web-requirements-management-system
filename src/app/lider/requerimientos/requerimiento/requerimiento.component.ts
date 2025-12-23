import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Requerimiento } from '../../../../model/requerimiento';
import { Consultor } from '../../../../model/consultor';
import { Funcional } from '../../../../model/funcional';
import { Ricefw } from '../../../../model/ricefw';
import { Proyecto } from '../../../../model/proyecto';
import { Estatus } from '../../../../model/estatus';
import { EstatusLider } from '../../../../model/estatus-lider';
import { CostoDeConsultor } from '../../../../model/costo-de-consultor';
import { RequerimientosService } from '../../../services/requerimientos.service';
import { ConsultoresService } from '../../../services/consultores.service';
import { FuncionalesService } from '../../../services/funcionales.service';
import { RicefwsService } from '../../../services/ricefws.service';
import { ProyectosService } from '../../../services/proyectos.service';
import { EstatusesService } from '../../../services/estatuses.service';
import { EstatusesLiderService } from '../../../services/estatuses-lider.service';
import { ConfiguracionesService } from '../../../services/configuraciones.service';
import { SessionService } from '../../../services/session.service';
import { UtilService } from '../../../services/util.service';
import { Estimacion } from '../../../../model/estimacion';
import { Usuario } from '../../../../model/usuario';
import { Configuracion } from '../../../../model/configuracion';
import { PaginationManager } from '../../../../util/pagination';
import { MatDialog } from '@angular/material/dialog';
import { DialogoTareaComponent } from './../../../tester/dialogo-tarea/dialogo-tarea.component';
import { TareasService } from '../../../services/tareas.service';
import { Tarea } from '../../../../model/tarea';
import { UsuariosService } from './../../../services/usuarios.service';
import { AppConfig } from './../../../../app-config';
import { Location } from '@angular/common';

class ProjectManagement {
    bac: number = 0;
    ac: number = 0;
    plannedCompletion: number = 0;
    pv: number = 0;
    actualCompletion: number = 0;
    ev: number = 0;
    cpi: number = 0;
    spi: number = 0;

    plannedCompletionPercent: number = 0;
    actualCompletionPercent: number = 0;
}

@Component({
    selector: 'requerimiento-component',
    templateUrl: './requerimiento.component.html'
})
export class RequerimientoComponent {

    baseHref = document.baseURI;

    tab: number = 1;

    gestion = new ProjectManagement();
    horasTranscurridas: number = 0;

    userRole: string = '';

    id: number;
    requerimiento: Requerimiento = new Requerimiento();
    consultores: Consultor[] = [];
    consultoresSinFiltrar: Consultor[] = [];
    funcionales: Funcional[] = [];
    ricefws: Ricefw[] = [];
    proyectos: Proyecto[] = [];
    estatuses: Estatus[] = [];
    estatusesLider: EstatusLider[] = [];
    tareas: Tarea[] = [];
    usuarios: Usuario[] = [];

    consultor: Consultor;
    costo: CostoDeConsultor = new CostoDeConsultor();

    cargando: boolean = false;
    creando: boolean = true;

    textoMensaje: string = '';
    tituloMensaje: string = '';
    mostrarMensaje: boolean = false;
    mostrarConfirmacionParaEliminar: boolean = false;
    mostrarCrearFuncional: boolean = false;

    errores: any = {};

    paginacionBitacoraDeCambiosDeEstatus: PaginationManager = new PaginationManager();
    paginacionTareas: PaginationManager = new PaginationManager();

    totalTareas: number = 0;

    funcional: Funcional = new Funcional();
    faltaNombreFuncional: boolean = false;

    mostrarConsultores: boolean = false;

    mostrarBitacora: boolean = false;

    buscarConsultor: string = "";


    constructor(
        private router: Router,
        private route: ActivatedRoute,
        public requerimientosService: RequerimientosService,
        private consultoresService: ConsultoresService,
        private funcionalesService: FuncionalesService,
        private ricefwsService: RicefwsService,
        private proyectosService: ProyectosService,
        private estatusesService: EstatusesService,
        private estatusesLiderService: EstatusesLiderService,
        private configuracionesService: ConfiguracionesService,
        private sessionService: SessionService,
        private tareasService: TareasService,
        private usuariosService: UsuariosService,
        public utilService: UtilService,
        private dialog: MatDialog,
        private location: Location
    ) {
        this.cargando = true;
        this.requerimiento.consultores = [];
        this.requerimiento.funcional = new Funcional();
        this.requerimiento.estimacion = new Estimacion();
        this.requerimiento.ricefw = new Ricefw();
        this.requerimiento.proyecto = new Proyecto();
        this.requerimiento.estatus = new Estatus();
        this.requerimiento.estatusLider = new EstatusLider();
        this.requerimiento.estimadoEnHoras = 0;

        //Se inicializan las horas de la estimacion en 0
        this.requerimiento.estimacion.recepcion = 0;
        this.requerimiento.estimacion.dt = 0;
        this.requerimiento.estimacion.codificacion = 0;
        this.requerimiento.estimacion.peerReviewDelCodigo = 0;
        this.requerimiento.estimacion.cambiosPeerReviewDelCodigo = 0;
        this.requerimiento.estimacion.especificacionTecnica = 0;
        this.requerimiento.estimacion.peerReviewDeEspecificacionTecnica = 0;
        this.requerimiento.estimacion.pruebasDev = 0;
        this.requerimiento.estimacion.pruebasQas = 0;
        this.requerimiento.estimacion.cambiosPorPruebasQas = 0;

        Promise.all([
            this.consultoresService.obtenerConsultores(),
            this.funcionalesService.obtenerFuncionales(),
            this.ricefwsService.obtenerRicefws(),
            this.proyectosService.obtenerProyectos(),
            this.estatusesService.obtenerEstatuses(),
            this.estatusesLiderService.obtenerEstatusesLider(),
            this.sessionService.getUsuario(),
            this.usuariosService.obtenerUsuariosNoAdmin(),
            // es importante que sea el ultimo, ver try/catch
            this.configuracionesService.obtenerConfiguracion('REQ-CXH')
        ]).then((results: any) => {

            let index = 0;

            this.consultores = results[index++];
            this.consultoresSinFiltrar = this.consultores;
            this.funcionales = results[index++];
            // this.funcionales.push(new Funcional());
            this.ricefws = results[index++];
            this.proyectos = results[index++];
            this.estatuses = results[index++];
            this.estatusesLider = results[index++];
            this.consultor = (results[index++] as Usuario).consultor;
            this.usuarios = results[index++];

            this.proyectos.sort((a, b) => {
                if (a.nombre < b.nombre) return -1;
                if (a.nombre > b.nombre) return +1;
                return 0;
            });

            try { this.requerimiento.costoPorHora = Number.parseFloat((results[index++] as Configuracion).valor); }
            catch (err) { console.error(err); }

        }).catch(error => console.error(error)).then(e => this.procesarParametrosDeRuta(route));

        if(this.userRole == "lider") { if (!this.utilService.validarPermiso(1)) this.router.navigate(['/inicio']); }
        else if(this.userRole == "consultor") { if (!this.utilService.validarPermiso(4)) this.router.navigate(['/inicio']); }
        else if(this.userRole == "tester") { if (!this.utilService.validarPermiso(5)) this.router.navigate(['/inicio']); }
    }

    procesarParametrosDeRuta(route: ActivatedRoute) {
        route.url.subscribe(r => this.userRole = r[0].path);
        route.params.subscribe(params => {
            if (params['idr'] != 'crear-nuevo') {
                this.creando = false;
                this.id = params['idr'];
                this.refrescar();
            } else {
                this.cargando = false;
                this.requerimiento.estatusLider = this.estatusesLider.find(e => e.id == "PEN"); //Inicializar estatusLider como Pendiente
                this.requerimiento.estatus = this.estatuses.find(e => e.id == "A0"); //Inicializar estatus como Asignado
            }
        });
    }

    cancelar() { /*this.router.navigate(['/' + this.userRole + '/requerimientos']);*/ this.location.back(); }

    refrescar() {
        this.cargando = true;
        this.requerimientosService
            .obtenerRequerimiento(this.id)
            .then(requerimiento => {
                this.requerimiento = requerimiento;
                if (this.requerimiento.funcional == null)
                    this.requerimiento.funcional = new Funcional();
                if (this.requerimiento.estimacion == null)
                    this.requerimiento.estimacion = new Estimacion();
                this.requerimiento.bitacoraDeCambiosDeEstatus.sort((a, b) => a.id - b.id);
                this.paginacionBitacoraDeCambiosDeEstatus.setArray(this.requerimiento.bitacoraDeCambiosDeEstatus);

                this.costo = new CostoDeConsultor();

                if (this.userRole == 'consultor') {
                    let found = this.requerimiento.costosDeConsultores.find(x => x.consultor.id == this.consultor.id);
                    if (found) this.costo = found;
                } else {
                    for (let varname in this.costo) {
                        let isBoolean = typeof (this.costo[varname]) === 'boolean';

                        // console.log('typeof(' + varname + ')' + typeof (this.costo[varname]))

                        this.costo[varname] = isBoolean ? this.requerimiento.costosDeConsultores.length != 0 : 0.0;
                        for (let i = 0; i < this.requerimiento.costosDeConsultores.length; i++) {
                            if (isBoolean) {
                                //      console.log(varname + ' &= ' + varname)
                                this.costo[varname] &= this.requerimiento.costosDeConsultores[i][varname];
                            } else {
                                this.costo[varname] += this.requerimiento.costosDeConsultores[i][varname];
                            }
                        }
                    }
                    console.log(this.costo);
                }

                // CPI y SPI
                {
                    console.log(this);
                    let horasInvertidas = 0;
                    for (let i = 0; i < this.requerimiento.costosDeConsultores.length; i++)
                        horasInvertidas += this.requerimiento.costosDeConsultores[i].getHorasInvertidas();

                    // DETALLES, HORA INICIO Y HORA FIN, ESPECIALMENTE FIN, 
                    // POR QUE SE USA PARA CALCULAR EL TIEMPO TRANSCURRIDO Y EN REQUERIMIENTOS DE UN DIA HACE UN DESMADRE
                    this.horasTranscurridas = this.requerimiento.obtenerHorasTranscurridas();

                    let avanceConfirmado = 0.0; // TODO
                    {
                        let porcentajes = {};
                        for (let nombreDelCampo in this.requerimiento.estimacion) {

                            if (nombreDelCampo == 'horas') continue;
                            if (nombreDelCampo == 'idRequerimiento') continue;
                            if (nombreDelCampo == 'idProyecto') continue;
                            if (nombreDelCampo == 'dt') continue;

                            let porcentajeDeEstimacion = this.requerimiento.estimacion[nombreDelCampo] / this.requerimiento.estimadoEnHoras;
                            porcentajes[nombreDelCampo] = porcentajeDeEstimacion;

                            if (
                                this.costo[nombreDelCampo + 'Terminado'] ||
                                this.costo[nombreDelCampo + 'Terminada'] ||
                                this.costo[nombreDelCampo + 'Terminados'] ||
                                this.costo[nombreDelCampo + 'Terminadas']) {
                                avanceConfirmado += porcentajeDeEstimacion;

                                console.log('sumando de ' + nombreDelCampo + " -> " + porcentajeDeEstimacion);
                            }

                        }
                        console.log(porcentajes);
                    }

                    let g = this.gestion;
                    g.bac = this.requerimiento.costoPorHora * this.requerimiento.estimadoEnHoras;
                    g.ac = this.requerimiento.costoPorHora * horasInvertidas;
                    g.plannedCompletion = this.horasTranscurridas / this.requerimiento.estimadoEnHoras;
                    g.pv = g.plannedCompletion * g.bac;
                    g.actualCompletion = avanceConfirmado;
                    g.ac = this.requerimiento.costoPorHora * horasInvertidas;
                    g.ev = g.actualCompletion * g.bac;
                    g.cpi = g.ev / g.ac;
                    g.spi = g.ev / g.pv;

                    g.plannedCompletionPercent = g.plannedCompletion * 100;
                    g.actualCompletionPercent = g.actualCompletion * 100;

                    console.log(g);

                }
                
                // TAREAS
                this.obtenerTareas()

            }).catch((response: any) => {
                this.tituloMensaje = "Error " + response.status;
                this.textoMensaje = "" + response;
                this.mostrarMensaje = true;
            }).then(() => this.cargando = false);
    }

    crear() {
        this.cargando = true;
        this.requerimientosService
            .crearRequerimiento(this.requerimiento)
            .then(requerimiento => this.cancelar())
            .catch(error => this.manejarError(error))
            .then(() => this.cargando = false)
    }

    guardar() {
        console.log(this.requerimiento)
        this.cargando = true;
        this.requerimientosService
            .actualizarRequerimiento(this.requerimiento)
            .then(requerimiento => this.cancelar())
            .catch(error => this.manejarError(error))
            .then(() => this.cargando = false)
    }

    guardarEstatus() {
        if (this.consultor) {
            this.cargando = true;
            this.requerimientosService
                .actualizarCostoDeConsultorParaRequerimiento(this.requerimiento.id, this.consultor.id, this.costo, this.requerimiento.estatus.id)
                .then(() => this.cancelar())
                .catch(error => this.manejarError(error))
                .then(() => this.cargando = false)
        } else {
            this.tituloMensaje = "Error";
            this.textoMensaje = "El usuario no tiene consultor asociado";
            this.mostrarMensaje = true;
        }
    }

    eliminar() {
        this.mostrarConfirmacionParaEliminar = false;
        this.cargando = true;
        this.requerimientosService
            .eliminarRequerimiento(this.id)
            .then(requerimiento => this.cancelar())
            .catch(error => this.manejarError(error))
            .then(() => this.cargando = false)
    }

    manejarError(err: any) {
        if (err instanceof HttpErrorResponse && err.status == 409) {
            this.cargando = false;
            let json = err.error;
            this.utilService.mostrarDialogoSimple(json.error, json.descripcion)
            this.errores = json.errores;
        } else {
            this.utilService.manejarError(err);
        }
        /*
        this.cargando = false;
        if (response.status == 409) {
            let json = response.body;
            this.tituloMensaje = json.error;
            this.textoMensaje = json.descripcion;
            this.mostrarMensaje = true;
            this.errores = json.errores;
        } else {
            try {
                this.tituloMensaje = "Error " + response.status;
                this.textoMensaje = response.text();
            } catch (ex) {
                this.tituloMensaje = 'ERROR';
                this.textoMensaje = '' + ex;
            }
            this.mostrarMensaje = true;
        }
        */
    }

    /*agregarConsultor() {
        if (!this.requerimiento.consultores) this.requerimiento.consultores = [];
        let p = new Consultor();
        p.id = this.consultores[0].id;
        this.requerimiento.consultores.push(p);
    }*/

    agregarConsultor(consultor: Consultor) {
        console.log("s")
        if (!this.requerimiento.consultores) this.requerimiento.consultores = [];
        if(this.verificarConsultorIncluido(consultor.id)) this.removerConsultor(consultor);
        else this.requerimiento.consultores.push(consultor);
    }

    removerConsultor(e: Consultor) {
        let start = this.requerimiento.consultores.findIndex(f => f == e);
        this.requerimiento.consultores.splice(start, 1);
    }

    verificarConsultorIncluido(idConsultor: number): boolean {
        return this.requerimiento.consultores.some(c => c.id == idConsultor);
    }

    crearFuncional() {
        if (!this.funcional.nombre) {this.faltaNombreFuncional = true}
        else {
            this.cargando = true;

            this.funcional.habilitado = true;

            this.funcionalesService
                .crearFuncional(this.funcional)
                .then(funcional => {

                    this.funcionalesService
                        .obtenerFuncionales()
                        .then(response => {
                            this.funcionales = response;
                        })
                        .catch(error => this.manejarError(error));

                    this.mostrarCrearFuncional = false;
                })
                .catch(error => this.manejarError(error))
                .then(() => this.cargando = false);
        }
    }

    obtenerTareas(){
        this.tareasService
            .obtenerTareasPorRequerimiento(this.requerimiento.id)
            .then(tareas => {
                this.tareas = tareas;
                console.log(this.tareas)
                this.paginacionTareas.setArray(this.tareas);
                this.totalTareas = this.tareas.length;

            })
            .catch(error => this.manejarError(error))
    }

    crearTarea() {
        this.dialog.open(DialogoTareaComponent, {
            data: { 
                requerimiento: this.requerimiento.id,
                idRequerimiento: this.requerimiento.idRequerimiento,
                requerimientoConsultores: this.requerimiento.consultores,
                creando: true,
                userRole: this.userRole
            },
            disableClose: true,
        }).afterClosed().toPromise().then(valor => {
            if (valor == 'creado') this.refrescar();
        }).catch(reason => this.utilService.manejarError(reason));
    }

    editarTarea(idTarea: string) {
        this.dialog.open(DialogoTareaComponent, {
            data: { 
                requerimiento: this.requerimiento.id,
                idRequerimiento: this.requerimiento.idRequerimiento,
                requerimientoConsultores: this.requerimiento.consultores,
                creando: false,
                userRole: this.userRole,
                idTarea: idTarea
            },
            disableClose: true,
        }).afterClosed().toPromise().then(valor => {
            if (valor == 'editado') this.refrescar();
        }).catch(reason => this.utilService.manejarError(reason));
    }

    mostrarResponsables(ids: number[]): string {
        let responsables = "";
        ids.forEach(id => {
            responsables += this.requerimiento.consultores.find(c => c.id == id) ? this.requerimiento.consultores.find(c => c.id == id).nombre : id.toString();
            responsables += ', ';
        });
        return responsables.substring(0, responsables.length - 2);
    }

    mostrarCreador(id: number): string {
        return this.usuarios.find(u => u.id == id) ? this.usuarios.find(u => u.id == id).nombre : id.toString();
    }

    mostrarFotoResponsable(id: number): string {
		let usuariosConsultor: Usuario[] = [];

		this.usuarios.forEach(u => {
			if(u.consultor) usuariosConsultor.push(u);
		});

		let rutaFoto = "";
        if(usuariosConsultor.find(u => u.consultor.id == id)) rutaFoto = usuariosConsultor.find(u => u.consultor.id == id).foto;
		// console.log(rutaFoto? true: false);
		return rutaFoto? rutaFoto: AppConfig.DEFAULT_USER_AVATAR;
	}

    busquedaConsultor() {
        let filtered = [];
        for (let i = 0; i < this.consultoresSinFiltrar.length; i++) {
            let r = this.consultoresSinFiltrar[i];

            let v = null;

            v = r.nombre;

            if (('' + v).toLowerCase().includes(('' + this.buscarConsultor).toLowerCase())) filtered.push(r);
        }
        this.consultores = filtered;
    }
}
