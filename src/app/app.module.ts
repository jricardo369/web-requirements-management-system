import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

import { MatSelectModule } from '@angular/material/select';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AppNavigationComponent } from './default/app-navigation/app-navigation.component';
import { AdministradorNavComponent } from './administracion/administrador-nav.component';
import { LiderNavComponent } from './lider/lider-nav.component';
import { TesterNavComponent } from './tester/tester-nav.component';
import { LoginComponent } from './default/login-form/login.component';
import { RecuperaComponent } from './default/recupera/recupera.component';
import { HomeComponent } from './default/home/home.component';
import { CambioCredencialesComponent } from './default/cambio-credenciales/cambio-credenciales.component';
import { NotFoundComponent } from './default/not-found/not-found.component';
import { UsuarioComponent } from './administracion/usuarios/usuario/usuario.component';
import { UsuariosComponent } from './administracion/usuarios/usuarios/usuarios.component';
import { ConsultoresComponent } from './administracion/consultores/consultores/consultores.component';
import { ConsultorComponent } from './administracion/consultores/consultor/consultor.component';
import { RicefwComponent } from './administracion/ricefws/ricefw/ricefw.component';
import { RicefwsComponent } from './administracion/ricefws/ricefws/ricefws.component';
import { EstatusComponent } from './administracion/estatuses/estatus/estatus.component';
import { EstatusesComponent } from './administracion/estatuses/estatuses/estatuses.component';
import { EstatusesLiderComponent } from './administracion/estatuses-lider/estatuses-lider/estatuses-lider.component';
import { EstatusLiderComponent } from './administracion/estatuses-lider/estatus-lider/estatus-lider.component';
import { FuncionalesComponent } from './administracion/funcionales/funcionales/funcionales.component';
import { FuncionalComponent } from './administracion/funcionales/funcional/funcional.component';
import { PermisoComponent } from './administracion/permisos/permiso/permiso.component';
import { PermisosComponent } from './administracion/permisos/permisos/permisos.component';
import { ConfiguracionComponent } from './administracion/configuraciones/configuracion/configuracion.component';
import { ConfiguracionesComponent } from './administracion/configuraciones/configuraciones/configuraciones.component';
import { ProyectoComponent } from './lider/proyectos/proyecto/proyecto.component';
import { ProyectosComponent } from './lider/proyectos/proyectos/proyectos.component';
import { RequerimientoComponent } from './lider/requerimientos/requerimiento/requerimiento.component';
import { RequerimientosComponent } from './lider/requerimientos/requerimientos/requerimientos.component';
import { ReportesComponent } from './lider/reportes/reportes.component';
import { LoginFormComponent } from './default/login-form/login-form.component';
import { HttpClientModule } from '@angular/common/http';
import { SessionService } from './services/session.service';
import { ConfiguracionesService } from './services/configuraciones.service';
import { RequerimientosService } from './services/requerimientos.service';
import { ProyectosService } from './services/proyectos.service';
import { RicefwsService } from './services/ricefws.service';
import { ConsultoresService } from './services/consultores.service';
import { UsuariosService } from './services/usuarios.service';
import { PermisosService } from './services/permisos.service';
import { FuncionalesService } from './services/funcionales.service';
import { EstatusesLiderService } from './services/estatuses-lider.service';
import { EstatusesService } from './services/estatuses.service';
import { ConsultorNavComponent } from './consultor/consultor-nav.component';
import { DialogoSimpleComponent } from './default/dialogo-simple/dialogo-simple.component';
import { DialogoLoginComponent } from './default/dialogo-login/dialogo-login.component';
import { UtilService } from './services/util.service';
import { FormsModule } from '@angular/forms';

import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatCardModule } from '@angular/material/card';
import { MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ServiceWorkerModule } from '@angular/service-worker';
import { environment } from '../environments/environment';
import { ResourceSharingPoolComponent } from './resource-sharing-pool/resource-sharing-pool.component';

import { registerLocaleData } from '@angular/common';
import localeMx from '@angular/common/locales/es-MX';
import { ReinicioPassComponent } from './default/reinicio-pass/reinicio-pass.component';
import { DialogoFotoPerfilComponent } from './default/dialogo-foto-perfil/dialogo-foto-perfil.component';
import { DialogoTareaComponent } from './tester/dialogo-tarea/dialogo-tarea.component';
import { DialogoCambioCredencialesComponent } from './default/dialogo-cambio-credenciales/dialogo-cambio-credenciales.component';
import { TareasService } from './services/tareas.service';
import { ComentariosTareaService } from './services/comentarios-tarea.service';
import { AdjuntosTareaService } from './services/adjuntos-tarea.service';
import { DialogoPreviewComponent } from './default/dialogo-preview/dialogo-preview.component';

registerLocaleData(localeMx, 'es-Mx');

@NgModule({
    declarations: [
        AppComponent,
        AppNavigationComponent,
        AdministradorNavComponent,
        LiderNavComponent,
        ConsultorNavComponent,
        TesterNavComponent,
        LoginComponent,
        RecuperaComponent,
        HomeComponent,
        CambioCredencialesComponent,
        NotFoundComponent,
        UsuarioComponent,
        UsuariosComponent,
        ConsultoresComponent,
        ConsultorComponent,
        RicefwComponent,
        RicefwsComponent,
        EstatusComponent,
        EstatusesComponent,
        EstatusesLiderComponent,
        EstatusLiderComponent,
        FuncionalesComponent,
        FuncionalComponent,
        PermisoComponent,
        PermisosComponent,
        ConfiguracionComponent,
        ConfiguracionesComponent,
        ProyectoComponent,
        ProyectosComponent,
        RequerimientoComponent,
        RequerimientosComponent,
        ReportesComponent,
        DialogoSimpleComponent,
        DialogoLoginComponent,
        LoginFormComponent,
        ResourceSharingPoolComponent,
        ReinicioPassComponent,
        DialogoFotoPerfilComponent,
        DialogoTareaComponent,
        DialogoCambioCredencialesComponent,
        DialogoPreviewComponent,
    ],
    imports: [
        BrowserModule,
        FormsModule,
        HttpClientModule,
        AppRoutingModule,
        BrowserAnimationsModule,
        MatIconModule,
        MatCardModule,
        MatButtonModule,
        MatInputModule,
        MatDialogModule,

        MatSelectModule,
        
        MatButtonToggleModule,
        MatProgressSpinnerModule,
        ServiceWorkerModule.register('ngsw-worker.js', { enabled: environment.production }) 
    ],
    providers: [
        SessionService,
        ConfiguracionesService,
        RequerimientosService,
        ProyectosService,
        RicefwsService,
        ConsultoresService,
        UsuariosService,
        PermisosService,
        FuncionalesService,
        EstatusesLiderService,
        EstatusesService,
        UtilService,
        TareasService,
        ComentariosTareaService,
        AdjuntosTareaService,
    ],
    entryComponents: [
        DialogoSimpleComponent,
        DialogoLoginComponent,
        DialogoFotoPerfilComponent,
        DialogoTareaComponent,
        DialogoCambioCredencialesComponent,
        DialogoPreviewComponent
    ],
    bootstrap: [
        AppComponent
    ]
})
export class AppModule { }
