import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cours-list',
  standalone: true,
  imports: [CommonModule, NgbModule],
  templateUrl: './cours-list.component.html',
  styleUrls: ['./cours-list.component.scss']
})
export class CoursListComponent implements OnInit {
  cours = signal<any[]>([]);

  constructor(private api: ApiService, public router: Router) {}

  ngOnInit() {
    this.api.getCours().subscribe({
      next: (data) => this.cours.set(data),
      error: () => alert('Erreur lors du chargement des cours')
    });
  }

  deleteCours(id: number) {
    this.api.deleteCours(id).subscribe({
      next: () => this.cours.update(cours => cours.filter(c => c.id_cours !== id)),
      error: () => alert('Erreur lors de la suppression')
    });
  }

  editCours(id: number) {
    this.router.navigate(['/manage-cours', id]);
  }
}