import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { KeynoteService } from '../services/keynote.service';
import { Keynote } from '../models/keynote.model';

@Component({
  selector: 'app-keynotes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="row">
      <div class="col-md-12">
        <h2>Liste des Keynotes</h2>
        <button class="btn btn-primary mb-3" (click)="showAddModal()">
          Ajouter Keynote
        </button>
        
        <div *ngIf="keynotes.length === 0" class="alert alert-info">
          Aucun keynote trouvé.
        </div>

        <div *ngFor="let keynote of keynotes" class="card">
          <div class="card-body">
            <h5 class="card-title">{{ keynote.nom }} {{ keynote.prenom }}</h5>
            <p class="card-text">
              <strong>Email:</strong> {{ keynote.email }}<br>
              <strong>Fonction:</strong> {{ keynote.fonction }}
            </p>
            <button class="btn btn-danger btn-sm" (click)="deleteKeynote(keynote.id!)">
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
            <h5 class="modal-title">Ajouter un Keynote</h5>
            <button type="button" class="btn-close" (click)="closeModal()"></button>
          </div>
          <div class="modal-body">
            <form #keynoteForm="ngForm">
              <div class="mb-3">
                <label class="form-label">Nom</label>
                <input type="text" class="form-control" [(ngModel)]="newKeynote.nom" name="nom" required>
              </div>
              <div class="mb-3">
                <label class="form-label">Prénom</label>
                <input type="text" class="form-control" [(ngModel)]="newKeynote.prenom" name="prenom" required>
              </div>
              <div class="mb-3">
                <label class="form-label">Email</label>
                <input type="email" class="form-control" [(ngModel)]="newKeynote.email" name="email" required>
              </div>
              <div class="mb-3">
                <label class="form-label">Fonction</label>
                <input type="text" class="form-control" [(ngModel)]="newKeynote.fonction" name="fonction" required>
              </div>
            </form>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" (click)="closeModal()">Annuler</button>
            <button type="button" class="btn btn-primary" (click)="saveKeynote()" [disabled]="!keynoteForm.form.valid">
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
export class KeynotesComponent implements OnInit {
  keynotes: Keynote[] = [];
  showModal = false;
  newKeynote: Keynote = {
    nom: '',
    prenom: '',
    email: '',
    fonction: ''
  };

  constructor(private keynoteService: KeynoteService) {}

  ngOnInit() {
    this.loadKeynotes();
  }

  loadKeynotes() {
    this.keynoteService.getAll().subscribe({
      next: (data) => this.keynotes = data,
      error: (error) => console.error('Error loading keynotes:', error)
    });
  }

  showAddModal() {
    this.showModal = true;
    this.newKeynote = {
      nom: '',
      prenom: '',
      email: '',
      fonction: ''
    };
  }

  closeModal() {
    this.showModal = false;
  }

  saveKeynote() {
    this.keynoteService.create(this.newKeynote).subscribe({
      next: () => {
        this.loadKeynotes();
        this.closeModal();
      },
      error: (error) => console.error('Error creating keynote:', error)
    });
  }

  deleteKeynote(id: number) {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce keynote?')) {
      this.keynoteService.delete(id).subscribe({
        next: () => this.loadKeynotes(),
        error: (error) => console.error('Error deleting keynote:', error)
      });
    }
  }
}
