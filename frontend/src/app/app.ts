import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from './core/auth.service';
import { Tickets } from './pages/tickets/tickets';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive, Tickets],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly appName = 'HelpDesk';
  protected auth = inject(AuthService);
}