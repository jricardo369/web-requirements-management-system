import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UtilService } from '../services/util.service';

import { HttpClient, HttpResponse } from '@angular/common/http';

interface IWorkspace {
    label: string;
    path: string;
    svgName: string;
    svg: string;
}

@Component({
    selector: 'consultor-nav-component',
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
export class ConsultorNavComponent {

    workspaces: IWorkspace[] = [
        { label: 'Consultor', path: 'consultor', svgName: 'user', svg: '' },
        { label: 'Tus requerimientos', path: 'consultor/requerimientos', svgName: 'assignment', svg: '' }
    ];

    constructor(private router: Router, private http: HttpClient, 
        public utilService: UtilService) { }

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