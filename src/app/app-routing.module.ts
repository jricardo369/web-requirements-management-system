import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { LoginComponent } from './default/login-form/login.component';
import { RecuperaComponent } from './default/recupera/recupera.component';
import { HomeComponent } from './default/home/home.component';
import { CambioCredencialesComponent } from './default/cambio-credenciales/cambio-credenciales.component';
import { NotFoundComponent } from './default/not-found/not-found.component';
import { UsuariosComponent } from './administracion/usuarios/usuarios/usuarios.component';
import { UsuarioComponent } from './administracion/usuarios/usuario/usuario.component';
import { ConsultoresComponent } from './administracion/consultores/consultores/consultores.component';
import { ConsultorComponent } from './administracion/consultores/consultor/consultor.component';
import { RicefwsComponent } from './administracion/ricefws/ricefws/ricefws.component';
import { RicefwComponent } from './administracion/ricefws/ricefw/ricefw.component';
import { EstatusesComponent } from './administracion/estatuses/estatuses/estatuses.component';
import { EstatusComponent } from './administracion/estatuses/estatus/estatus.component';
import { EstatusesLiderComponent } from './administracion/estatuses-lider/estatuses-lider/estatuses-lider.component';
import { EstatusLiderComponent } from './administracion/estatuses-lider/estatus-lider/estatus-lider.component';
import { FuncionalesComponent } from './administracion/funcionales/funcionales/funcionales.component';
import { FuncionalComponent } from './administracion/funcionales/funcional/funcional.component';
import { PermisosComponent } from './administracion/permisos/permisos/permisos.component';
import { PermisoComponent } from './administracion/permisos/permiso/permiso.component';
import { ConfiguracionesComponent } from './administracion/configuraciones/configuraciones/configuraciones.component';
import { ConfiguracionComponent } from './administracion/configuraciones/configuracion/configuracion.component';
import { ProyectosComponent } from './lider/proyectos/proyectos/proyectos.component';
import { ProyectoComponent } from './lider/proyectos/proyecto/proyecto.component';
import { RequerimientoComponent } from './lider/requerimientos/requerimiento/requerimiento.component';
import { RequerimientosComponent } from './lider/requerimientos/requerimientos/requerimientos.component';
import { ReportesComponent } from './lider/reportes/reportes.component';
import { ReinicioPassComponent } from './default/reinicio-pass/reinicio-pass.component';

export const routes: Routes = [
    
    { path: '', pathMatch: 'full', redirectTo: 'inicio', },

    { path: 'ingresar', component: LoginComponent },
    { path: 'recupera', component: RecuperaComponent },
    { path: 'reinicio-pass', component: ReinicioPassComponent },
    { path: 'inicio', component: HomeComponent },
    { path: 'credenciales', component: CambioCredencialesComponent },
    { path: 'pagina-no-encontrada', component: NotFoundComponent },

    { path: 'administrador/usuarios', component: UsuariosComponent },
    { path: 'administrador/usuarios/:id', component: UsuarioComponent },
    { path: 'administrador/consultores', component: ConsultoresComponent },
    { path: 'administrador/consultores/:id', component: ConsultorComponent },
    { path: 'administrador/ricefws', component: RicefwsComponent },
    { path: 'administrador/ricefws/:id', component: RicefwComponent },
    { path: 'administrador/estatuses', component: EstatusesComponent },
    { path: 'administrador/estatuses/:id', component: EstatusComponent },
    { path: 'administrador/estatuses-lider', component: EstatusesLiderComponent },
    { path: 'administrador/estatuses-lider/:id', component: EstatusLiderComponent },
    { path: 'administrador/funcionales', component: FuncionalesComponent },
    { path: 'administrador/funcionales/:id', component: FuncionalComponent },
    { path: 'administrador/permisos', component: PermisosComponent },
    { path: 'administrador/permisos/:id', component: PermisoComponent },
    { path: 'administrador/configuraciones', component: ConfiguracionesComponent },
    { path: 'administrador/configuraciones/:id', component: ConfiguracionComponent },
    { path: 'administrador', redirectTo: 'administrador/configuraciones' },

    { path: 'lider/proyectos', component: ProyectosComponent },
    { path: 'lider/proyectos/:id', component: ProyectoComponent },
    { path: 'lider/proyectos/:id/:idr', component: RequerimientoComponent },
    { path: 'lider/requerimientos', component: RequerimientosComponent },
    { path: 'lider/requerimientos/:idr', component: RequerimientoComponent },
    { path: 'lider/reportes', component: ReportesComponent },
    { path: 'lider', redirectTo: 'lider/requerimientos' },
    
    { path: 'tester/requerimientos', component: RequerimientosComponent },
    { path: 'tester/requerimientos/:idr', component: RequerimientoComponent },
    { path: 'tester', redirectTo: 'tester/requerimientos' },

    { path: 'consultor/requerimientos', component: RequerimientosComponent },
    { path: 'consultor/requerimientos/:idr', component: RequerimientoComponent },
    { path: 'consultor', redirectTo: 'consultor/requerimientos' },

    { path: '**', redirectTo: 'pagina-no-encontrada' },
];

@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
})
export class AppRoutingModule { }

interface CustomSearchItem {
    title: string,
    subtitle: string,
    component: any,
    uri: string,
    svgSrc: string,
    permiso: number
};

const appSearchProto: CustomSearchItem[] = [
    // { title: 'Cambiar credenciales', subtitle: 'Inicio', component: CambioCredencialesComponent, uri: '', svgSrc: 'security', permiso: 2 },
    { title: 'Usuarios', subtitle: 'Administrador', component: UsuariosComponent, uri: '', svgSrc: 'group', permiso: 3 },
    { title: 'Consultores', subtitle: 'Administrador', component: ConsultoresComponent, uri: '', svgSrc: 'users-cog', permiso: 2 },
    { title: 'Ricefws', subtitle: 'Administrador', component: RicefwsComponent, uri: '', svgSrc: 'star', permiso: 2 },
    { title: 'Estatus', subtitle: 'Administrador', component: EstatusesComponent, uri: '', svgSrc: 'check-box', permiso: 2 },
    { title: 'Estatus lider', subtitle: 'Administrador', component: EstatusesLiderComponent, uri: '', svgSrc: 'assignment-turned-in', permiso: 2 },
    { title: 'Funcionales', subtitle: 'Administrador', component: FuncionalesComponent, uri: '', svgSrc: 'group', permiso: 2 },
    { title: 'Permisos', subtitle: 'Administrador', component: PermisosComponent, uri: '', svgSrc: 'assignment-ind', permiso: 2 },
    { title: 'Configuraciones', subtitle: 'Administrador', component: ConfiguracionesComponent, uri: '', svgSrc: 'settings', permiso: 2 },

    { title: 'Proyectos', subtitle: 'Lider', component: ProyectosComponent, uri: '', svgSrc: 'box', permiso: 1 },
    { title: 'Requerimientos', subtitle: 'Lider', component: RequerimientosComponent, uri: '', svgSrc: 'assignment', permiso: 1 },
    { title: 'Reportes', subtitle: 'Lider', component: ReportesComponent, uri: '', svgSrc: 'report', permiso: 1 },

    { title: 'Requerimientos', subtitle: 'Consultor', component: RequerimientosComponent, uri: '', svgSrc: 'assignment', permiso: 4 },

    { title: 'Requerimientos', subtitle: 'Tester', component: RequerimientosComponent, uri: '', svgSrc: 'assignment', permiso: 5 },
];

function fillUri(): CustomSearchItem[] {
    appSearchProto.forEach(e => e.uri = routes.find(i => i.component == e.component).path);
    return appSearchProto;
}

export const appSearch: CustomSearchItem[] = fillUri();