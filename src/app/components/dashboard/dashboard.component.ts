import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, NgbModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
  user = signal<string>('Utilisateur'); // Peut être amélioré avec un profil utilisateur

  constructor(private api: ApiService) {}

  logout() {
    this.api.logout().subscribe({
      next: () => window.location.href = '/login',
      error: () => alert('Erreur lors de la déconnexion')
    });
  }
}