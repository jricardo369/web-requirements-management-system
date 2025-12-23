import { Injectable } from '@angular/core';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { MatDialog } from '@angular/material/dialog';
import { DialogoSimpleComponent } from '../default/dialogo-simple/dialogo-simple.component';
import { DialogoLoginComponent } from '../default/dialogo-login/dialogo-login.component';
import { SessionService } from './session.service';

@Injectable()
export class UtilService {

    workspaceNavMenuShortened = false;

    constructor(
        private sessionService:SessionService, private dialog: MatDialog) { }

    /*manejarError(reason: any) {

        console.error(reason);

        let titulo = 'Error ' + reason.status;
        let texto = reason;

        if (reason instanceof HttpErrorResponse) {

            if (reason.status == 401 || reason.status == 0) {
                this.mostrarDialogoLogin();
                return;
            }

            texto = reason.error;

            // TRATANDO DE INTERPRETAR UN SERVICE RESULT
            if (reason.error && reason.error.result) {
                titulo = texto.result.status;
                texto = texto.result.message;
            }

            // TRATANDO DE INTERPRETAR UN CONFLICTS
            // conflicts: [{id: "referencia", value: "size must be between 0 and 16"}]
            if (reason.error && reason.error.conflicts) {
                texto = reason.error.conflicts[0].id + ': ' + reason.error.conflicts[0].value;
            }

        } else if (texto.message) {
            texto = texto.message;
        }



        this.dialog.open(DialogoSimpleComponent, {
            data: {
                titulo: titulo,
                texto: texto,
                botones: [{ texto: 'Entendido', color: 'accent' },]
            },
            disableClose: true,
        });

    }*/

    manejarError(reason: any) {

        console.error(reason);

        let titulo = '';
        let texto = reason;

        if (reason instanceof HttpErrorResponse) {

            if (reason.status == 403) {
                this.mostrarDialogoLogin();
                return;
            }

            if (reason.error) {

                // CUALQUIER TEXTO QUE VENGA ES BUENO PARA MOSTRAR COMO ERROR
                texto = reason.error;

                // TRATANDO DE INTERPRETAR UN SERVICE RESULT
                if (reason.error.result) {
                    titulo = texto.result.status;
                    texto = texto.result.message;
                }

                // TRATANDO DE INTERPRETAR UN CONFLICTS
                // conflicts: [{id: "referencia", value: "size must be between 0 and 16"}]
                if (reason.error.conflicts) {
                    texto = reason.error.conflicts[0].id + ': ' + reason.error.conflicts[0].value;
                }

                // MANEJANDO EL messageDialogDto DE CAJA CHICA
                if (reason.error.messageDialogDto) {
                    titulo = reason.error.messageDialogDto.title;
                    texto = reason.error.messageDialogDto.message;
                }

                if (reason.error.status) {
                    titulo = reason.error.error;
                    texto = reason.error.message;
                }

                // MANEJANDO los errores que regresan JSON
                if (texto.substring(0,1) === '{') {
                    let json = JSON.parse(texto);
                    if (json.status) {
                        titulo = json.error;
                        texto = json.message;
                    }
                }

                // Manejando el object ProgressEvent
                if (reason.status == 0) {
                    titulo = reason.name;
                    texto = reason.message;
                }

            } else {
                titulo = 'Error ' + reason.status;
                texto = "El error no cuenta con descripción";
            }

        } else if (texto.message) {
            texto = texto.message;
        }



        this.dialog.open(DialogoSimpleComponent, {
            data: {
                titulo: titulo,
                texto: texto,
                botones: [{ texto: 'Entendido', color: 'accent' },]
            },
            disableClose: true,
        });

    }

    mostrarDialogoLogin() { this.dialog.open(DialogoLoginComponent, { disableClose: true, closeOnNavigation: true }); }

    /**
     * 
     * @param titulo titulo a mostrar
     * @param texto texto a mostrar
     * @param okText texto de ok
     * @param noText texto de no
     */
    mostrarDialogoSimple(titulo: string, texto: string, okText: string = "Entendido", noText: string = null, okOptionColor: string = "primary"): Promise<any> {

        let botones = [
            { texto: okText, color: okOptionColor, valor: 'ok' }
        ];

        if (noText) botones.unshift({ texto: noText, color: null, valor: 'no' })

        let dialogRef = this.dialog.open(DialogoSimpleComponent, {
            data: {
                titulo: titulo,
                texto: texto,
                botones: botones,
            },
            disableClose: false,
        });
        return dialogRef.afterClosed().toPromise();
    }

    /**
     * 
     * @param titulo titulo a mostrar
     * @param texto texto a mostrar
     * @param okText texto de ok
     * @param noText texto de no
     * @param campos campos del formulario
     */
    mostrarDialogoConFormulario(titulo: string, texto: string, okText: string = "Entendido", noText: string = null, campos: any[] = []): Promise<any> {

        let botones = [
            { texto: okText, color: 'primary', valor: 'ok' }
        ];

        if (noText) botones.unshift({ texto: noText, color: null, valor: 'no' })

        let dialogRef = this.dialog.open(DialogoSimpleComponent, {
            data: {
                titulo: titulo,
                texto: texto,
                botones: botones,
                fields: campos
            },
            disableClose: false,
        });
        return dialogRef.afterClosed().toPromise();
    }

    /**
     * 
     * @param titulo 
     * @param texto 
     * @param okText 
     * @param noText 
     * @param label etiqueta que aparece sobre el combobox
     * @param items combox items
     * @param displayField campo de los elementos del combobox para mostrar en la lista
     * @param sublabel texto que aparece debajo del combobox
     */
    mostrarDialogoCombobox(titulo: string, texto: string, okText: string = "Aceptar", noText: string = "Cancelar",
        label: string, items: any[], displayField: string, sublabel: string): Promise<any> {

        let botones = [
            { texto: okText, color: 'primary', valor: 'ok' }
        ];

        if (noText) botones.unshift({ texto: noText, color: null, valor: 'no' })

        let dialogRef = this.dialog.open(DialogoSimpleComponent, {
            data: {
                titulo: titulo,
                texto: texto,
                botones: botones,
                comboboxLabel: label,
                comboboxItems: items,
                comboboxDisplayField: displayField,
                comboboxSublabel: sublabel
            },
            disableClose: false,
        });
        return dialogRef.afterClosed().toPromise();
    }

    deshabilitaRetroceso() {
        console.log('aqui');
        window.location.hash="no-back-button";
        window.location.hash="Again-No-back-button" //chrome
        window.onhashchange=function(){
            window.location.hash="";
        }
    }

    validarPermiso(permiso: number): boolean {
        // console.log(permiso)
        let permisos  = this.sessionService.permisosUsuario;
        if (permisos) {
            let p = permisos.find(p => p.id == permiso);
            if (p) return true;
            else return false;
        } else return false;
    }

}
