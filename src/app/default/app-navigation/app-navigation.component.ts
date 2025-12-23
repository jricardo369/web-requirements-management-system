import { Component, ViewChildren, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { HttpResponse } from '@angular/common/http';
import { Usuario } from '../../../model/usuario';
import { SessionService } from '../../services/session.service';
import { appSearch } from './../../app-routing.module';
import { DomSanitizer } from '@angular/platform-browser';
import { MatDialog } from '@angular/material/dialog';
import { DialogoFotoPerfilComponent } from '../dialogo-foto-perfil/dialogo-foto-perfil.component';
import { DialogoCambioCredencialesComponent } from '../dialogo-cambio-credenciales/dialogo-cambio-credenciales.component';
import { UtilService } from '../../services/util.service';
import { AppConfig } from './../../../app-config';

interface AppNavItem {
    label: string,
    uri: string,
    svgSrc: string,
    // AJUSTE
    permiso: number
    // AJUSTE END
}

@Component({
    selector: 'app-nav',
    templateUrl: './app-navigation.component.html'
})
export class AppNavigationComponent {

    baseHref = document.baseURI;

    @ViewChildren('userDiv') userDiv;
    @ViewChild('appNavMenuFilterInput') appNavMenuFilterInput;

    appNavMenuClass: string = 'app-nav-menu hidden';
    appNavMenuFilter: string = '';

    searchBarPlaceholder: string = "";
    searchBarClass: string = "appNavSearchBar blured";
    searchBarQuery: string = '';
    searchScreens = [];
    searchSections = [];

    usuario: Usuario = new Usuario();

    foto: any;

    filteredItems: AppNavItem[] = [];
    filteredItemsBusqueda: AppNavItem[] = [];
    items: AppNavItem[] = [
        { label: 'Administrador', uri: 'administrador', svgSrc: 'user-shield', permiso: 2 },
        { label: 'Lider', uri: 'lider', svgSrc: 'user-tie', permiso: 1 },
        { label: 'Consultor', uri: 'consultor', svgSrc: 'user', permiso: 4 },
        { label: 'Tester', uri: 'tester', svgSrc: 'tester', permiso: 5 },
    ];

    constructor(
        private sessionService: SessionService,
		private utilService: UtilService,
        private router: Router,
        private domSanitizer: DomSanitizer,
        private dialog: MatDialog
    ) {

        // AJUSTE
        /*this.sessionService.getUsuario().then(u => {
            this.filteredItems = [];
            if (!u) return;
            u.permisos.forEach(p => {
                let item = this.items.find(i => i.permiso == p.id);
                if (item) this.filteredItems.push(item);
            });
        });*/
        // AJUSTE END

        this.sessionService.isSessionValid().then(valid => {

            // console.log('VALID : ' + valid)

            if (!valid) this.router.navigate(['/ingresar']);
            else this.sessionService.getUsuario().then(u => {
                this.usuario = u;
                // console.log(this.usuario);

                this.filteredItems = [];
                this.filteredItemsBusqueda = [];
                if (!this.usuario) return;
                this.usuario.permisos.forEach(p => {
                    let item = this.items.find(i => i.permiso == p.id);
                    if (item) this.filteredItems.push(item);
                });
                this.filteredItemsBusqueda = this.filteredItems;

                this.getImagen(this.usuario.foto);

            });
        }).catch(r => { console.log(r); console.log(r); this.router.navigate(['/ingresar']); });
    }

    private searchScore(sentence: string): number {
        let score = 0;
        let words = sentence.split(' ');
        for (let i = 0; i < words.length; i++)
            if (words[i].toLowerCase().startsWith(this.searchBarQuery.toLowerCase()))
                score += 10;
        return score;
    }

    onSearchBarChange() {
        if (this.searchBarQuery.length == 0) {
            this.searchSections = [];
            this.searchScreens = [];
            return;
        }
        this.searchSections = this.filteredItems.filter(e => e.label.toLowerCase().includes(this.searchBarQuery.toLowerCase()));
        this.searchSections.sort((a, b) => this.searchScore(b.label) - this.searchScore(a.label));

        this.searchScreens = appSearch.filter(e => e.title.toLowerCase().includes(this.searchBarQuery.toLowerCase()));
        // console.log(this.usuario)
        let searchScreensfiltered = [];
        this.usuario.permisos.forEach(p => {
            this.searchScreens.forEach(s => {
                if (s.permiso == p.id) searchScreensfiltered.push(s);
            });
        });
        this.searchScreens = searchScreensfiltered;
        this.searchScreens.sort((a, b) => this.searchScore(b.title) * (b.subtitle == '' ? 0.5 : 1) - this.searchScore(a.title) * (a.subtitle == '' ? 0.5 : 1));
        // console.log(this.searchScreens);
    }

    onSearchSectionClick(e: AppNavItem) {
        this.router.navigate([e.uri]);
    }

    onSearchScreenClick(e) {
        this.router.navigate([e.uri]);
    }

    onSearchBarFocus() {
        this.searchBarClass = 'appNavSearchBar';
        this.searchBarPlaceholder = 'Encuentra pantallas u operaciones';
    }

    onSearchBarBlur() {
        this.searchBarClass = 'appNavSearchBar blured';
        this.searchBarPlaceholder = '';
        this.searchBarQuery = '';
        this.searchSections = [];
        this.searchScreens = [];
    }

    focusUserDiv() {
        this.userDiv.first.nativeElement.focus();
    }

    logout() {
        this.sessionService.cerrarSesion().then(r => this.router.navigate(['/ingresar'])).catch(r => console.error(r));
    }

    openNavMenu() {
        this.appNavMenuClass = 'app-nav-menu';
        this.appNavMenuFilterInput.nativeElement.focus();
    }

    closeAppNavMenu() {
        this.appNavMenuClass = 'app-nav-menu hidden';
        this.appNavMenuFilterInput.nativeElement.blur();
    }

    onNavItemClick(e: AppNavItem) {
        this.router.navigate([e.uri]);
    }

    onNavHomeItemClick() {
        this.router.navigate(['']);
    }

    filterChange() {
        let ee = this.filteredItems;
        let ff = this.appNavMenuFilter;
        // console.log(ee);
        // console.log(ff);
        if (this.appNavMenuFilter == '') {
            this.filteredItemsBusqueda = this.filteredItems;
        } else {
            this.filteredItemsBusqueda = [];
            this.filteredItemsBusqueda = this.filteredItems.filter(e => e.label.toLowerCase().indexOf(this.appNavMenuFilter.toLowerCase()) > -1);
        }
    }

    getImagen(imgString: string) {
        if (imgString) {
            /*var Buffer = require('buffer').Buffer;
            var base64String = Buffer.from(imgString, 'hex').toString('base64');*/
            this.foto = this.domSanitizer.bypassSecurityTrustResourceUrl(imgString);
        }
        else {
            this.foto = AppConfig.DEFAULT_USER_AVATAR;
        }
    }

    cambiarQuitarFoto() {
        console.log("span")
        let dialogRef = this.dialog.open(DialogoFotoPerfilComponent, {
            disableClose: true,
            data: { usuario: this.usuario.username, foto: this.usuario.foto }
        }); 
    }

    cambiarConfiguraciones() {
        this.dialog.open(DialogoCambioCredencialesComponent, {
            disableClose: false,
            data: { usuario: this.usuario.username }
        }).afterClosed().toPromise().then(valor => {
            if (valor == 'cambiado') {
                let noImportaElResultadoNavega = r => this.router.navigate(['/ingresar']);
				this.sessionService.cerrarSesion().then(noImportaElResultadoNavega).catch(noImportaElResultadoNavega);
            }
        }).catch(reason => this.utilService.manejarError(reason));
    }
}