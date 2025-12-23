import { Component } from '@angular/core';
import { Router } from '@angular/router';

import { HttpClient, HttpResponse } from '@angular/common/http';
import { UtilService } from '../services/util.service';


interface IWorkspace {
    label: string;
    path: string;
    svgName: string;
    svg: string;
}

@Component({
    selector: 'lider-nav-component',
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
    `
})
export class LiderNavComponent {

    workspaces: IWorkspace[] = [
        { label: 'Lider', path: 'lider', svgName: 'user-tie', svg: '' },
        { label: 'Requerimientos', path: 'lider/requerimientos', svgName: 'assignment', svg: '' },
        { label: 'Proyectos', path: 'lider/proyectos', svgName: 'box', svg: '' },
        { label: 'Reportes', path: 'lider/reportes', svgName: 'report', svg: '' },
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