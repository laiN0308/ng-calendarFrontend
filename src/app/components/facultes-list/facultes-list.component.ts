import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { Router } from '@angular/router';

@Component({
  selector: 'app-facultes-list',
  standalone: true,
  imports: [CommonModule, NgbModule],
  templateUrl: './facultes-list.component.html',
  styleUrls: ['./facultes-list.component.scss']
})
export class FacultesListComponent implements OnInit {
  facultes = signal<any[]>([]);

  constructor(private api: ApiService, public router: Router) {}

  ngOnInit() {
    this.api.getFacultes().subscribe({
      next: (data) => this.facultes.set(data),
      error: () => alert('Erreur lors du chargement des facultés')
    });
  }

  deleteFaculte(id: number) {
    this.api.deleteFaculte(id).subscribe({
      next: () => this.facultes.update(facultes => facultes.filter(f => f.id_faculte !== id)),
      error: () => alert('Erreur lors de la suppression')
    });
  }

  editFaculte(id: number) {
    this.router.navigate(['/manage-faculte', id]);
  }
}