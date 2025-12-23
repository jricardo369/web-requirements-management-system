import { isDevMode } from "@angular/core";

// =====================================================
// ASI SE BUILDEA, COMO EL DE ABAJO (cualquiera de las dos)
// ng build --prod --optimization --build-optimizer --aot
// ng build --prod --optimization --build-optimizer --aot --base-href /SistemaContabilidadAngular --deploy-url /SistemaContabilidadAngular/
// =====================================================

let apiHostname = window.location.hostname;
let apiPort = window.location.port;
let apiResource = "sisreq";

import { environment } from './environments/environment';

console.log(environment);

if (environment.production) {
    // PRO
    apiHostname = window.location.hostname;
    apiPort = '19090';
} else {
    // DEV
    // apiHostname = '52.177.194.193';
    // apiPort = '19090';
    apiHostname = 'localhost';
    apiPort = '8080';
}

export class AppConfig {

    public static API_HOST: String = apiHostname;
    public static API_PORT: String = apiPort;
    public static API_RESOURCE: String = apiResource;
    public static ANGULAR_URL: string = window.location.protocol + '//' + window.location.hostname + ':' + window.location.port + '/';
    public static API_URL: String = window.location.protocol + '//' + apiHostname + ':' + apiPort + '/' + apiResource + '/';
    public static API_BASE_URL: String = window.location.protocol + '//' + apiHostname + ':' + apiPort;
    public static DEFAULT_USER_AVATAR: string = document.baseURI + "assets/img/portrait-demo.png";
    public static OPTIONS = { withCredentials: true, };


    constructor() {

    }
}

console.log('LE URI : ' + AppConfig.API_URL);