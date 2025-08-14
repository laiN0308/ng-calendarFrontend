import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = 'http://localhost:8000/';  // Remplace par l'URL de ton backend
  private token: string | null = null;

  constructor(private http: HttpClient) {
    this.token = localStorage.getItem('token');  // Charge le token au démarrage
  }

  // Gestion du token
  isAuthenticated(): boolean {
    return !!this.token;
  }

  setToken(token: string) {
    this.token = token;
    localStorage.setItem('token', token);
  }

  clearToken() {
    this.token = null;
    localStorage.removeItem('token');
  }

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': this.token ? `Token ${this.token}` : ''
    });
  }

  // Gestion des erreurs
  private handleError(error: any): Observable<never> {
    const errorMessage = error.error?.detail || error.message || 'Une erreur est survenue';
    console.error('Erreur API:', errorMessage);
    return throwError(() => new Error(errorMessage));
  }

  // Authentification
  login(username: string, password: string): Observable<any> {
    return this.http.post(`${this.baseUrl}api/login/`, { username, password }).pipe(
      tap((response: any) => this.setToken(response.token)),
      catchError(this.handleError)
    );
  }

  logout(): Observable<any> {
    return this.http.post(`${this.baseUrl}api/logout/`, {}, { headers: this.getHeaders() }).pipe(
      tap(() => this.clearToken()),
      catchError(this.handleError)
    );
  }

  // Cours
  getCours(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}api/cours/`, { headers: this.getHeaders() }).pipe(
      catchError(this.handleError)
    );
  }

  getCoursById(id: number): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}api/cours/${id}/`, { headers: this.getHeaders() }).pipe(
      catchError(this.handleError)
    );
  }

  createCours(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}api/cours/`, data, { headers: this.getHeaders() }).pipe(
      catchError(this.handleError)
    );
  }

  updateCours(id: number, data: any): Observable<any> {
    return this.http.put(`${this.baseUrl}api/cours/${id}/`, data, { headers: this.getHeaders() }).pipe(
      catchError(this.handleError)
    );
  }

  deleteCours(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}api/cours/${id}/`, { headers: this.getHeaders() }).pipe(
      catchError(this.handleError)
    );
  }

  // Professeurs
  getProfesseurs(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}api/professeurs/`, { headers: this.getHeaders() }).pipe(
      catchError(this.handleError)
    );
  }

  getProfesseurById(id: number): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}api/professeurs/${id}/`, { headers: this.getHeaders() }).pipe(
      catchError(this.handleError)
    );
  }

  createProfesseur(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}api/professeurs/`, data, { headers: this.getHeaders() }).pipe(
      catchError(this.handleError)
    );
  }

  updateProfesseur(id: number, data: any): Observable<any> {
    return this.http.put(`${this.baseUrl}api/professeurs/${id}/`, data, { headers: this.getHeaders() }).pipe(
      catchError(this.handleError)
    );
  }

  deleteProfesseur(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}api/professeurs/${id}/`, { headers: this.getHeaders() }).pipe(
      catchError(this.handleError)
    );
  }

  // Facultés
  getFacultes(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}api/facultes/`, { headers: this.getHeaders() }).pipe(
      catchError(this.handleError)
    );
  }

  getFaculteById(id: number): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}api/facultes/${id}/`, { headers: this.getHeaders() }).pipe(
      catchError(this.handleError)
    );
  }

  createFaculte(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}api/facultes/`, data, { headers: this.getHeaders() }).pipe(
      catchError(this.handleError)
    );
  }

  updateFaculte(id: number, data: any): Observable<any> {
    return this.http.put(`${this.baseUrl}api/facultes/${id}/`, data, { headers: this.getHeaders() }).pipe(
      catchError(this.handleError)
    );
  }

  deleteFaculte(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}api/facultes/${id}/`, { headers: this.getHeaders() }).pipe(
      catchError(this.handleError)
    );
  }

  // Salles
  getSalles(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}api/salles/`, { headers: this.getHeaders() }).pipe(
      catchError(this.handleError)
    );
  }

  getSalleById(id: number): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}api/salles/${id}/`, { headers: this.getHeaders() }).pipe(
      catchError(this.handleError)
    );
  }

  createSalle(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}api/salles/`, data, { headers: this.getHeaders() }).pipe(
      catchError(this.handleError)
    );
  }

  updateSalle(id: number, data: any): Observable<any> {
    return this.http.put(`${this.baseUrl}api/salles/${id}/`, data, { headers: this.getHeaders() }).pipe(
      catchError(this.handleError)
    );
  }

  deleteSalle(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}api/salles/${id}/`, { headers: this.getHeaders() }).pipe(
      catchError(this.handleError)
    );
  }

  // Calendrier
  getCalendrier(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}api/calendrier/`, { headers: this.getHeaders() }).pipe(
      catchError(this.handleError)
    );
  }

  getCalendrierById(id: number): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}api/calendrier/${id}/`, { headers: this.getHeaders() }).pipe(
      catchError(this.handleError)
    );
  }

  createCalendrier(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}api/calendrier/`, data, { headers: this.getHeaders() }).pipe(
      catchError(this.handleError)
    );
  }

  updateCalendrier(id: number, data: any): Observable<any> {
    return this.http.put(`${this.baseUrl}api/calendrier/${id}/`, data, { headers: this.getHeaders() }).pipe(
      catchError(this.handleError)
    );
  }

  deleteCalendrier(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}api/calendrier/${id}/`, { headers: this.getHeaders() }).pipe(
      catchError(this.handleError)
    );
  }

  // Cours Prérequis
  getCoursPrerequis(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}api/cours-prerequis/`, { headers: this.getHeaders() }).pipe(
      catchError(this.handleError)
    );
  }

  getCoursPrerequisById(id: number): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}api/cours-prerequis/${id}/`, { headers: this.getHeaders() }).pipe(
      catchError(this.handleError)
    );
  }

  createCoursPrerequis(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}api/cours-prerequis/`, data, { headers: this.getHeaders() }).pipe(
      catchError(this.handleError)
    );
  }

  updateCoursPrerequis(id: number, data: any): Observable<any> {
    return this.http.put(`${this.baseUrl}api/cours-prerequis/${id}/`, data, { headers: this.getHeaders() }).pipe(
      catchError(this.handleError)
    );
  }

  deleteCoursPrerequis(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}api/cours-prerequis/${id}/`, { headers: this.getHeaders() }).pipe(
      catchError(this.handleError)
    );
  }

  // Programmer plusieurs séances
  programmerSeances(seances: any[]): Observable<any> {
    return this.http.post(`${this.baseUrl}api/programmer-seances/`, { seances }, { headers: this.getHeaders() }).pipe(
      catchError(this.handleError)
    );
  }
}