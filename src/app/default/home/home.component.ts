import { Component } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { SessionService } from '../../services/session.service';

@Component({
    selector: 'home-component',
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.css']
})
export class HomeComponent {

    valid: boolean = false;

    posts: any[] = [];

    constructor(private sessionService: SessionService, private router: Router) {

        //para borrar los filtros guardados en el localStorage del modulo de Requerimientos
        localStorage.removeItem('filtroReqsFechaI');
        localStorage.removeItem('filtroReqsFechaF');

        this.sessionService.isSessionValid().then(valid => this.valid = valid).catch(err => console.error(err));

        for (let i = 0; i < 15; i++) {
            let e: any = {};
            e.titulo = 'Lorem';
            e.subtitulo = 'Ipsum';
            e.texto = 'Dolor sit amet';
            e.a = Math.floor(Math.random() * 640);
            e.b = Math.floor(Math.random() * 640);
            this.posts.push(e);
        }
    }

}
