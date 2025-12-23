import { Component, OnInit } from '@angular/core';
import { SwPush, SwUpdate } from '@angular/service-worker';
import { SessionService } from './services/session.service';
import { UtilService } from './services/util.service';
import { MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';
import { Router } from '@angular/router';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {

    title = 'sisreq2020';
    isAppBarVisible = false;
    isRouterOutletVisible = false;

    constructor(
        private swPush: SwPush,
        private updates: SwUpdate,
        private sessionService: SessionService,
        private utilService: UtilService,
        private iconRegistry: MatIconRegistry,
        private sanitizer: DomSanitizer,
        private router: Router
    ) {

        // this.myServiceWorkerTest();
        
        [
            'menu', 'search', 'stop', 'account-circle', 'arrow-forward', 'check-box-outline-blank', 'star',
            'box', 'delete', 'refresh', 'add-box', 'oval', 'check-box', 'edit', 'more-vert','fedora-hat',
            'arrow-back', 'arrow-forward', 'person', 'security', 'done', 'done-all',
            'add', 'remove', 'airplane', 'areas', 'bar-code', 'print',
            'clasesg', 'close', 'file-upload', 'file-download', 'filter-list',
            'gi', 'group', 'remove-shopping-cart', 'report',
            'shop', 'shopping-cart', 'sort', 'tclases', 'test', 'cancel',
            'test2', 'travel', 'trolley', 'update', 'settings',
            'assignment', 'assignment-ind', 'assignment-turned-in',
            'information', 'questions', 'send', 'photo', 'attach_file',
            'user-cog', 'user-shield', 'user-tie', 'users-cog', 'tester',
            'user', 'arrow-up', 'arrow-down'
        ].forEach(e => iconRegistry.addSvgIcon(e, sanitizer.bypassSecurityTrustResourceUrl('assets/svg/' + e + '.svg')));
    }

    ngOnInit(): void {
        this.sessionService
            .isSessionValid()
            .then(isValid => {
                if (!isValid) {
                    this.isAppBarVisible = false;
                    this.router.navigateByUrl('/ingresar');
                } else this.isAppBarVisible = true;
            })
            .catch(reason => this.utilService.manejarError(reason))
            .then(() => this.isRouterOutletVisible = true);
    }

    showNotification(title: string, options: NotificationOptions) {
        navigator.serviceWorker.getRegistration().then(reg => {
            reg.showNotification(title, options).then(res => {
                console.log("showed notification", res)
            }, err => {
                console.error(err)
            });
        });
    }

    myServiceWorkerTest() {

        // if (!('serviceWorker' in navigator)) throw new Error('No Service Worker support!')
        // if (!('PushManager' in window)) throw new Error('No Push API Support!')

        window['Notification']
            .requestPermission()
            .then(e => { console.log(e); }) // "granted"
            .catch(e => { console.error(e); });

        navigator.serviceWorker
            .register('raw.js')
            .then(e => { console.log(e); })
            .catch(e => { console.error(e); });




    }
}

