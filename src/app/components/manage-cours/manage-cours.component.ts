
import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-manage-cours',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, NgbModule],
  templateUrl: './manage-cours.component.html',
  styleUrls: ['./manage-cours.component.scss']
})
export class ManageCoursComponent {
  coursForm: FormGroup;
  coursList = signal<any[]>([]);
  facultes = signal<any[]>([]);
  professeurs = signal<any[]>([]);
  errorMessage = signal<string | null>(null);
  isEditMode = signal(false);
  coursId = signal<string | null>(null);

  constructor(
    private fb: FormBuilder,
    private api: ApiService,
    public router: Router,
    private route: ActivatedRoute
  ) {
    this.coursForm = this.fb.group({
      nom: ['', Validators.required],
      description: ['', Validators.required],
      duree: [null, [Validators.required, Validators.min(1)]],
      prerequis_ids: [[]],
      facultes_proposant: [[], Validators.required],
      professeurs_enseignants: [[]]
    });

    this.loadData();

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode.set(true);
      this.coursId.set(id);
      this.api.getCoursById(Number(id)).subscribe({
        next: (data) => {
          this.coursForm.patchValue({
            nom: data.nom,
            description: data.description,
            duree: data.duree,
            prerequis_ids: data.prerequis_ids || [],
            facultes_proposant: data.facultes_proposant || [],
            professeurs_enseignants: data.professeurs_enseignants || []
          });
        },
        error: (error) => {
          this.errorMessage.set(error.message || 'Erreur lors du chargement du cours');
        }
      });
    }
  }

  loadData() {
    this.api.getCours().subscribe({
      next: (data) => this.coursList.set(data),
      error: (error) => this.errorMessage.set(error.message || 'Erreur lors du chargement des cours')
    });

    this.api.getFacultes().subscribe({
      next: (data) => this.facultes.set(data),
      error: (error) => this.errorMessage.set(error.message || 'Erreur lors du chargement des facultés')
    });

    this.api.getProfesseurs().subscribe({
      next: (data) => this.professeurs.set(data),
      error: (error) => this.errorMessage.set(error.message || 'Erreur lors du chargement des professeurs')
    });
  }

  isFormValid(): boolean {
    return this.coursForm.valid && this.coursForm.get('facultes_proposant')?.value.length > 0;
  }

  saveCours() {
    if (!this.isFormValid()) {
      this.coursForm.markAllAsTouched();
      this.errorMessage.set('Veuillez remplir tous les champs obligatoires et sélectionner au moins une faculté.');
      return;
    }

    const data = this.coursForm.getRawValue();
    if (this.isEditMode()) {
      this.api.updateCours(Number(this.coursId()), data).subscribe({
        next: () => {
          alert('Cours mis à jour !');
          this.router.navigate(['/cours']);
        },
        error: (error) => {
          this.errorMessage.set(error.message || 'Erreur lors de la mise à jour. Vérifiez les données saisies.');
        }
      });
    } else {
      this.api.createCours(data).subscribe({
        next: () => {
          alert('Cours créé !');
          this.router.navigate(['/cours']);
        },
        error: (error) => {
          this.errorMessage.set(error.message || 'Erreur lors de la création. Vérifiez les données saisies.');
          console.error('Erreur API:', error);
        }
      });
    }
  }
}
