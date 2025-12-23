import { Component } from '@angular/core';
import { Router } from '@angular/router';

import { HttpClient, HttpResponse } from '@angular/common/http';


import { Usuario } from '../../model/usuario';
import { SessionService } from '../services/session.service';
import { UtilService } from '../services/util.service';

interface IWorkspace {
    label: string;
    path: string;
    svgName: string;
    svg: string;
}

@Component({
    selector: 'administrador-nav-component',
    template: `
        <style>
        :host {
            display: flex;
            flex-flow: column;
            height: 100%;
        }

        button.iigwo.bottom {
            margin-top: auto;
            margin-bottom: 8px;
            border-top: 1px rgba(0,0,0,0.1) solid;
        }
        </style>
        <button *ngFor='let workspace of workspaces; let i = index' class='{{i == 0 ? "iigwo home" : (isWorkspaceCurrentPath(workspace) ? "iigwo accent" : "iigwo")}}'
            (click)='navigateToWorkspacePath($event, workspace)'>
            <mat-icon svgIcon="{{workspace.svgName}}"></mat-icon>
            <label>{{workspace.label}}</label>
        </button>
        <button class="iigwo bottom" (click)="utilService.workspaceNavMenuShortened = !utilService.workspaceNavMenuShortened">
            <mat-icon svgIcon="arrow-back" *ngIf="!utilService.workspaceNavMenuShortened"></mat-icon>
            <mat-icon svgIcon="arrow-forward" *ngIf="utilService.workspaceNavMenuShortened"></mat-icon>
            <label *ngIf="!utilService.workspaceNavMenuShortened">Ocultar</label>
            <label *ngIf="utilService.workspaceNavMenuShortened">Mostrar</label>
        </button>
    `})
export class AdministradorNavComponent {

    workspaces: IWorkspace[] = [];

    constructor(
        private router: Router,
        private http: HttpClient,
        private sessionService: SessionService, 
        public utilService: UtilService
    ) {
        this.workspaces.push({ label: 'Administrador', path: 'administrador', svgName: 'user-shield', svg: '' });
        this.workspaces.push({ label: 'Consultores', path: 'administrador/consultores', svgName: 'users-cog', svg: '' });
        this.workspaces.push({ label: 'Ricefws', path: 'administrador/ricefws', svgName: 'star', svg: '' });
        this.workspaces.push({ label: 'Estatus', path: 'administrador/estatuses', svgName: 'check-box', svg: '' });
        this.workspaces.push({ label: 'Permisos', path: 'administrador/permisos', svgName: 'assignment-ind', svg: '' });
        this.workspaces.push({ label: 'Configuraciones', path: 'administrador/configuraciones', svgName: 'settings', svg: '' });
        this.workspaces.push({ label: 'Funcionales', path: 'administrador/funcionales', svgName: 'group', svg: '' });
        this.workspaces.push({ label: 'Estatus lider', path: 'administrador/estatuses-lider', svgName: 'assignment-turned-in', svg: '' });
        sessionService.getUsuario().then(u => {
            if (u.permisos) {
                let p = u.permisos.find(p => p.id == 3);
                if (p) this.workspaces.push({ label: 'Usuarios', path: 'administrador/usuarios', svgName: 'group', svg: '' });
            }
        })
    }

    isWorkspaceCurrentPath(workspace: IWorkspace) {
        return window.location.pathname.startsWith(workspace.path);
    }

    navigateToWorkspacePath(event, workspace: IWorkspace): void {
        // console.log('=> ' + workspace.path);
        this.reiniciarFechasFiltroReqs(workspace);

        this.router.navigate([workspace.path]);
    }

    reiniciarFechasFiltroReqs(workspace: IWorkspace) { //para borrar los filtros guardados en el localStorage caundo se salga del modulo de Requerimientos
        if (workspace.label != 'Requerimientos') {
            localStorage.removeItem('filtroReqsFechaI');
            localStorage.removeItem('filtroReqsFechaF');
        }
    }

}