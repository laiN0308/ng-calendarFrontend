import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-manage-cours',
  standalone: true,
  imports: [CommonModule, FormsModule, NgbModule],
  templateUrl: './manage-cours.component.html',
  styleUrls: ['./manage-cours.component.scss']
})
export class ManageCoursComponent {
  cours = signal({
    id_cours: null,
    nom: '',
    description: '',
    duree: null,
    prerequis: [],
    professeurs_enseignants: [],
    facultes_proposant: []
  });

  constructor(private api: ApiService, public router: Router, private route: ActivatedRoute) {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.api.getCoursById(Number(id)).subscribe({
        next: (data) => this.cours.set(data),
        error: () => alert('Erreur lors du chargement du cours')
      });
    }
  }

  saveCours() {
    const data = this.cours();
    if (data.id_cours) {
      this.api.updateCours(data.id_cours, data).subscribe({
        next: () => {
          alert('Cours mis à jour !');
          this.router.navigate(['/cours']);
        },
        error: () => alert('Erreur lors de la mise à jour')
      });
    } else {
      this.api.createCours(data).subscribe({
        next: () => {
          alert('Cours créé !');
          this.router.navigate(['/cours']);
        },
        error: () => alert('Erreur lors de la création')
      });
    }
  }
}