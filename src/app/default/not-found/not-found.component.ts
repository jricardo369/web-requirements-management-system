import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
    selector: 'not-found-component',
    templateUrl: './not-found.component.html'
})
export class NotFoundComponent {

    host = "";
    originalUrl = "";

    constructor(private router: Router) {
        /*
        let subscription: Subscription = this.router.events.subscribe((val) => {
            this.originalUrl = 'UNKNOWN'; // val.url
            this.host = window.location.host;
            subscription.unsubscribe();
        });
        */
    }
}