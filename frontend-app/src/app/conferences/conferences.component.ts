import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ConferenceService } from '../services/conference.service';
import { Conference } from '../models/conference.model';

@Component({
  selector: 'app-conferences',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="row">
      <div class="col-md-12">
        <h2>Liste des Conférences</h2>
        <button class="btn btn-primary mb-3" (click)="showAddModal()">
          Ajouter Conférence
        </button>
        
        <div *ngIf="conferences.length === 0" class="alert alert-info">
          Aucune conférence trouvée.
        </div>

        <div *ngFor="let conference of conferences" class="card">
          <div class="card-body">
            <h5 class="card-title">{{ conference.titre }}</h5>
            <p class="card-text">
              <strong>Type:</strong> {{ conference.type }}<br>
              <strong>Date:</strong> {{ conference.date }}<br>
              <strong>Durée:</strong> {{ conference.duree }} heures<br>
              <strong>Inscrits:</strong> {{ conference.nombreInscrits }}<br>
              <strong>Score:</strong> {{ conference.score }}
            </p>
            <button class="btn btn-danger btn-sm" (click)="deleteConference(conference.id!)">
              Supprimer
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal -->
    <div class="modal" [class.show]="showModal" [style.display]="showModal ? 'block' : 'none'">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Ajouter une Conférence</h5>
            <button type="button" class="btn-close" (click)="closeModal()"></button>
          </div>
          <div class="modal-body">
            <form #conferenceForm="ngForm">
              <div class="mb-3">
                <label class="form-label">Titre</label>
                <input type="text" class="form-control" [(ngModel)]="newConference.titre" name="titre" required>
              </div>
              <div class="mb-3">
                <label class="form-label">Type</label>
                <select class="form-control" [(ngModel)]="newConference.type" name="type" required>
                  <option value="ACADEMIQUE">Académique</option>
                  <option value="COMMERCIALE">Commerciale</option>
                </select>
              </div>
              <div class="mb-3">
                <label class="form-label">Date</label>
                <input type="date" class="form-control" [(ngModel)]="newConference.date" name="date" required>
              </div>
              <div class="mb-3">
                <label class="form-label">Durée (heures)</label>
                <input type="number" class="form-control" [(ngModel)]="newConference.duree" name="duree" required>
              </div>
              <div class="mb-3">
                <label class="form-label">Nombre d'inscrits</label>
                <input type="number" class="form-control" [(ngModel)]="newConference.nombreInscrits" name="nombreInscrits" required>
              </div>
              <div class="mb-3">
                <label class="form-label">Score</label>
                <input type="number" step="0.1" class="form-control" [(ngModel)]="newConference.score" name="score" required>
              </div>
            </form>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" (click)="closeModal()">Annuler</button>
            <button type="button" class="btn btn-primary" (click)="saveConference()" [disabled]="!conferenceForm.form.valid">
              Enregistrer
            </button>
          </div>
        </div>
      </div>
    </div>
    <div class="modal-backdrop fade" [class.show]="showModal" *ngIf="showModal"></div>
  `,
  styles: [`
    .modal.show {
      display: block;
      background: rgba(0,0,0,0.5);
    }
  `]
})
export class ConferencesComponent implements OnInit {
  conferences: Conference[] = [];
  showModal = false;
  newConference: Conference = {
    titre: '',
    type: 'ACADEMIQUE',
    date: '',
    duree: 0,
    nombreInscrits: 0,
    score: 0
  };

  constructor(private conferenceService: ConferenceService) {}

  ngOnInit() {
    this.loadConferences();
  }

  loadConferences() {
    this.conferenceService.getAll().subscribe({
      next: (data) => this.conferences = data,
      error: (error) => console.error('Error loading conferences:', error)
    });
  }

  showAddModal() {
    this.showModal = true;
    this.newConference = {
      titre: '',
      type: 'ACADEMIQUE',
      date: '',
      duree: 0,
      nombreInscrits: 0,
      score: 0
    };
  }

  closeModal() {
    this.showModal = false;
  }

  saveConference() {
    this.conferenceService.create(this.newConference).subscribe({
      next: () => {
        this.loadConferences();
        this.closeModal();
      },
      error: (error) => console.error('Error creating conference:', error)
    });
  }

  deleteConference(id: number) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette conférence?')) {
      this.conferenceService.delete(id).subscribe({
        next: () => this.loadConferences(),
        error: (error) => console.error('Error deleting conference:', error)
      });
    }
  }
}
