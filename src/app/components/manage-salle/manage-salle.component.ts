import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-manage-salle',
  standalone: true,
  imports: [CommonModule, FormsModule, NgbModule],
  templateUrl: './manage-salle.component.html',
  styleUrls: ['./manage-salle.component.scss']
})
export class ManageSalleComponent {
  salle = signal({
    id_salle: null,
    nom: '',
    capacite: null,
    disponibilite: ''
  });

  constructor(private api: ApiService, public router: Router, private route: ActivatedRoute) {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.api.getSalleById(Number(id)).subscribe({
        next: (data) => this.salle.set(data),
        error: () => alert('Erreur lors du chargement de la salle')
      });
    }
  }

  saveSalle() {
    const data = this.salle();
    if (data.id_salle) {
      this.api.updateSalle(data.id_salle, data).subscribe({
        next: () => {
          alert('Salle mis à jour !');
          this.router.navigate(['/salles']);
        },
        error: () => alert('Erreur lors de la mise à jour')
      });
    } else {
      this.api.createSalle(data).subscribe({
        next: () => {
          alert('Salle créée !');
          this.router.navigate(['/salles']);
        },
        error: () => alert('Erreur lors de la création')
      });
    }
  }
}