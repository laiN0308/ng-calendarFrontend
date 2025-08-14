import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-manage-faculte',
  standalone: true,
  imports: [CommonModule, FormsModule, NgbModule],
  templateUrl: './manage-faculte.component.html',
  styleUrls: ['./manage-faculte.component.scss']
})
export class ManageFaculteComponent {
  faculte = signal({
    id_faculte: null,
    nom: ''
  });

  constructor(private api: ApiService, public router: Router, private route: ActivatedRoute) {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.api.getFaculteById(Number(id)).subscribe({
        next: (data) => this.faculte.set(data),
        error: () => alert('Erreur lors du chargement de la faculté')
      });
    }
  }

  saveFaculte() {
    const data = this.faculte();
    if (data.id_faculte) {
      this.api.updateFaculte(data.id_faculte, data).subscribe({
        next: () => {
          alert('Faculté mis à jour !');
          this.router.navigate(['/facultes']);
        },
        error: () => alert('Erreur lors de la mise à jour')
      });
    } else {
      this.api.createFaculte(data).subscribe({
        next: () => {
          alert('Faculté créée !');
          this.router.navigate(['/facultes']);
        },
        error: () => alert('Erreur lors de la création')
      });
    }
  }
}