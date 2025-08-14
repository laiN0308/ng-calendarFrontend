import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { Router } from '@angular/router';

@Component({
  selector: 'app-professeurs-list',
  standalone: true,
  imports: [CommonModule, NgbModule],
  templateUrl: './professeurs-list.component.html',
  styleUrls: ['./professeurs-list.component.scss']
})
export class ProfesseursListComponent implements OnInit {
  professeurs = signal<any[]>([]);

  constructor(private api: ApiService, public router: Router) {}

  ngOnInit() {
    this.api.getProfesseurs().subscribe({
      next: (data) => this.professeurs.set(data),
      error: () => alert('Erreur lors du chargement des professeurs')
    });
  }

  deleteProfesseur(id: number) {
    this.api.deleteProfesseur(id).subscribe({
      next: () => this.professeurs.update(professeurs => professeurs.filter(p => p.id_prof !== id)),
      error: () => alert('Erreur lors de la suppression')
    });
  }

  editProfesseur(id: number) {
    this.router.navigate(['/manage-professeur', id]);
  }
}