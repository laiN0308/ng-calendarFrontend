import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-calendrier-view',
  standalone: true,
  imports: [CommonModule, NgbModule],
  templateUrl: './calendar-view.component.html',
  styleUrls: ['./calendar-view.component.scss']
})
export class CalendrierViewComponent implements OnInit {
  seances = signal<any[]>([]);

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.api.getCalendrier().subscribe({
      next: (data) => this.seances.set(data),
      error: () => alert('Erreur lors du chargement du calendrier')
    });
  }

  deleteSeance(id: number) {
    this.api.deleteCalendrier(id).subscribe({
      next: () => this.seances.update(seances => seances.filter(s => s.id_planning !== id)),
      error: () => alert('Erreur lors de la suppression')
    });
  }
}