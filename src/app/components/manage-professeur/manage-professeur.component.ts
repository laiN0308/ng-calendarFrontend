import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-manage-professeur',
  standalone: true,
  imports: [CommonModule, FormsModule, NgbModule],
  templateUrl: './manage-professeur.component.html',
  styleUrls: ['./manage-professeur.component.scss']
})
export class ManageProfesseurComponent {
  professeur = signal({
    id_prof: null,
    nom: '',
    disponibilites: ''
  });

  constructor(private api: ApiService, public router: Router, private route: ActivatedRoute) {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.api.getProfesseurById(Number(id)).subscribe({
        next: (data) => this.professeur.set(data),
        error: () => alert('Erreur lors du chargement du professeur')
      });
    }
  }

  saveProfesseur() {
    const data = this.professeur();
    if (data.id_prof) {
      this.api.updateProfesseur(data.id_prof, data).subscribe({
        next: () => {
          alert('Professeur mis à jour !');
          this.router.navigate(['/professeurs']);
        },
        error: () => alert('Erreur lors de la mise à jour')
      });
    } else {
      this.api.createProfesseur(data).subscribe({
        next: () => {
          alert('Professeur créé !');
          this.router.navigate(['/professeurs']);
        },
        error: () => alert('Erreur lors de la création')
      });
    }
  }
}