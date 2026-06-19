import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';

import { Subject, filter, takeUntil } from 'rxjs';

import { AuthService } from './services/auth';
import { AuthStateService } from './services/auth-state';
import { RouteDataService } from './services/route-data';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit, OnDestroy {
  private readonly destroy$ = new Subject<void>();

  private readonly authService = inject(AuthService);
  private readonly routeDataService = inject(RouteDataService);
  private readonly router = inject(Router);
  private readonly title = inject(Title);

  protected readonly mainTitle = signal<string>('Angular App Template');
  protected readonly loggedUser = inject(AuthStateService).loggedUser;

  ngOnInit(): void {
    this.authService.init();
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntil(this.destroy$),
      )
      .subscribe((_) =>
        this.title.setTitle(`${this.routeDataService.get()['title']} | ${this.mainTitle()}`),
      );
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
