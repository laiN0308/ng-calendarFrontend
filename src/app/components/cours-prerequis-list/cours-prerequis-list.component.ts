import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cours-prerequis-list',
  standalone: true,
  imports: [CommonModule, NgbModule],
  templateUrl: './cours-prerequis-list.component.html',
  styleUrls: ['./cours-prerequis-list.component.scss']
})
export class CoursPrerequisListComponent implements OnInit {
  coursPrerequis = signal<any[]>([]);

  constructor(private api: ApiService, public router: Router) {}

  ngOnInit() {
    this.api.getCoursPrerequis().subscribe({
      next: (data) => this.coursPrerequis.set(data),
      error: () => alert('Erreur lors du chargement des prérequis')
    });
  }

  deleteCoursPrerequis(id: number) {
    this.api.deleteCoursPrerequis(id).subscribe({
      next: () => this.coursPrerequis.update(pr => pr.filter(p => p.id !== id)),
      error: () => alert('Erreur lors de la suppression')
    });
  }

  editCoursPrerequis(id: number) {
    this.router.navigate(['/manage-cours-prerequis', id]);
  }
}