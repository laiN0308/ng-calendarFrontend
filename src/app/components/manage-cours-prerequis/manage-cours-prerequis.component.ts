import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-manage-cours-prerequis',
  standalone: true,
  imports: [CommonModule, FormsModule, NgbModule],
  templateUrl: './manage-cours-prerequis.component.html',
  styleUrls: ['./manage-cours-prerequis.component.scss']
})
export class ManageCoursPrerequisComponent {
  coursPrrequis = signal({
    id: null,
    cours_principal: null,
    cours_prrequis: null
  });
  cours = signal<any[]>([]);

  constructor(private api: ApiService, public router: Router, private route: ActivatedRoute) {
    this.api.getCours().subscribe({
      next: (data) => this.cours.set(data),
      error: () => alert('Erreur lors du chargement des cours')
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.api.getCoursPrerequisById(Number(id)).subscribe({
        next: (data) => this.coursPrrequis.set(data),
        error: () => alert('Erreur lors du chargement du prérequis')
      });
    }
  }

  saveCoursPrrequis() {
    const data = {
      cours_principal: this.coursPrrequis().cours_principal,
      cours_prrequis: this.coursPrrequis().cours_prrequis
    };
    const id = this.coursPrrequis().id;
    if (id) {
      this.api.updateCoursPrerequis(id, data).subscribe({
        next: () => {
          alert('Prérequis mis à jour !');
          this.router.navigate(['/cours-prrequis']);
        },
        error: () => alert('Erreur lors de la mise à jour')
      });
    } else {
      this.api.createCoursPrerequis(data).subscribe({
        next: () => {
          alert('Prérequis créé !');
          this.router.navigate(['/cours-prrequis']);
        },
        error: () => alert('Erreur lors de la création')
      });
    }
  }
}