import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-programmer-seances',
  standalone: true,
  imports: [CommonModule, FormsModule, NgbModule],
  templateUrl: './programmer-seances.component.html',
  styleUrls: ['./programmer-seances.component.scss']
})
export class ProgrammerSeancesComponent implements OnInit {
  seances = signal<any[]>([{ cours: null, professeur: null, salle: null, date: '', heure: '' }]);
  cours = signal<any[]>([]);
  professeurs = signal<any[]>([]);
  salles = signal<any[]>([]);

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.api.getCours().subscribe({
      next: (data) => this.cours.set(data),
      error: () => alert('Erreur lors du chargement des cours')
    });
    this.api.getProfesseurs().subscribe({
      next: (data) => this.professeurs.set(data),
      error: () => alert('Erreur lors du chargement des professeurs')
    });
    this.api.getSalles().subscribe({
      next: (data) => this.salles.set(data),
      error: () => alert('Erreur lors du chargement des salles')
    });
  }

  addSeance() {
    this.seances.update(seances => [...seances, { cours: null, professeur: null, salle: null, date: '', heure: '' }]);
  }

  programmer() {
    this.api.programmerSeances(this.seances()).subscribe({
      next: () => alert('Séances programmées !'),
      error: (err) => alert('Erreur : ' + JSON.stringify(err.error))
    });
  }
}