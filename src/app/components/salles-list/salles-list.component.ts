import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { Router } from '@angular/router';

@Component({
  selector: 'app-salles-list',
  standalone: true,
  imports: [CommonModule, NgbModule],
  templateUrl: './salles-list.component.html',
  styleUrls: ['./salles-list.component.scss']
})
export class SallesListComponent implements OnInit {
  salles = signal<any[]>([]);

  constructor(private api: ApiService, public router: Router) {}

  ngOnInit() {
    this.api.getSalles().subscribe({
      next: (data) => this.salles.set(data),
      error: () => alert('Erreur lors du chargement des salles')
    });
  }

  deleteSalle(id: number) {
    this.api.deleteSalle(id).subscribe({
      next: () => this.salles.update(salles => salles.filter(s => s.id_salle !== id)),
      error: () => alert('Erreur lors de la suppression')
    });
  }

  editSalle(id: number) {
    this.router.navigate(['/manage-salle', id]);
  }
}