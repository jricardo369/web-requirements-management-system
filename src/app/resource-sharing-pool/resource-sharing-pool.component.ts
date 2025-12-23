import { Component, OnInit, OnDestroy } from '@angular/core';
import { AppConfig } from './../../app-config';
import { UtilService } from '../services/util.service';
import { SessionService } from '../services/session.service';
import { Usuario } from '../../model/usuario';

@Component({
    selector: 'app-resource-sharing-pool',
    templateUrl: './resource-sharing-pool.component.html',
    styleUrls: ['./resource-sharing-pool.component.scss']
})
export class ResourceSharingPoolComponent implements OnInit, OnDestroy {

    private ws: WebSocket;
    array = [];
    usuario: Usuario;

    constructor(
        private utilService: UtilService,
        private sessionService: SessionService
    ) {
    }

    ngOnInit() {
        console.log("INIT");
        this.sessionService.getUsuario().then(usuario => {
            this.usuario = usuario;
            this.conectarConWs();
        });
    }

    ngOnDestroy(): void {
        console.log("DESTROY");
        // if (this.ws) this.ws.close();
    }

    conectarConWs() {
        var ws = new WebSocket("ws://" + AppConfig.API_HOST + ":" + AppConfig.API_PORT + "/" + AppConfig.API_RESOURCE + "/sharingboard");

        ws.onopen = () => {

            // Web Socket is connected, send data using send()
            // ws.send("Message to send");
            // alert("Message is sent...");
        };

        ws.onmessage = (evt) => {
            var received_msg = evt.data;
            // alert("Message is received...");
            console.log(received_msg);

            let array = [];
            let map = JSON.parse(received_msg);
            for (let key in map) array.push(map[key]);
            array.sort((a, b) => {
                if (a.resource < b.resource) return -1;
                if (a.resource > b.resource) return +1;
                return 0;
            })
            this.array = array;
        };

        ws.onclose = () => {

            // websocket is closed.
            // alert("Connection is closed...");
        };

        this.ws = ws;
    }

    agregarRecurso() {
        let fields = [
            { label: "Recurso", placeholder: "El usuario a compartir", value: "" },
            { label: "Dueño", placeholder: "El dueño del usuario", value: "" }
        ];
        this.utilService.mostrarDialogoConFormulario(
            "Detallar recurso",
            "Detalle el recurso compartido que desea agregar, este recurso no está asegurado con HTTPS, no agregue contraseñas",
            "Agregar recurso", "Cancelar", fields)
            .then(r => {
                console.log(r);
                if (r != "ok") return;
                this.ws.send(JSON.stringify({
                    resource: fields[0].value,
                    owner: fields[1].value,
                    holder: this.usuario.username,
                    status: 'disponible',
                }));
            })
            .catch(e => this.utilService.manejarError(e));
    }

    reclamar(e) {
        e.holder = this.usuario.username;
        this.ws.send(JSON.stringify(e));
    }

    liberar(e) {
        e.holder = null;
        this.ws.send(JSON.stringify(e));
    }
}
