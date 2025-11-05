import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Ticket } from '../models/ticket';

@Injectable({
  providedIn: 'root'
})
export class TicketService {
  private apiUrl = 'http://localhost:3000/tickets';

  constructor(private http: HttpClient) { }
  
  getAgentTickets(): Observable<Ticket[]> {
    return this.http.get<Ticket[]>(`${this.apiUrl}/agent-tasks`);
  } 
   
  getPhotosCreateurs(): Observable<Ticket[]> {
    return this.http.get<Ticket[]>(`${this.apiUrl}/photo-createur`);
  } 
  getAllTickets(): Observable<Ticket[]> {
    return this.http.get<Ticket[]>(`${this.apiUrl}/all`);
  }

  getFilteredTickets(filters: {
    status?: string,
    priorite?: string,
    categorie?: string,
    dateDebut?: string,
    dateFin?: string
  }): Observable<Ticket[]> {
    let params = new HttpParams();
    
    if (filters.status) params = params.set('status', filters.status);
    if (filters.priorite) params = params.set('priorite', filters.priorite);
    if (filters.categorie) params = params.set('categorie', filters.categorie);
    if (filters.dateDebut) params = params.set('dateDebut', filters.dateDebut);
    if (filters.dateFin) params = params.set('dateFin', filters.dateFin);
    
    return this.http.get<Ticket[]>(`${this.apiUrl}/filtered`, { params });
  }

  getTicketById(id: string): Observable<Ticket> {
    return this.http.get<Ticket>(`${this.apiUrl}/${id}`);
  }

  updateTicket(id: string, ticketData: Partial<Ticket>): Observable<{ message: string; ticket: Ticket }> {
    return this.http.put<{ message: string; ticket: Ticket }>(`${this.apiUrl}/${id}`, ticketData);
  }

  addComment(id: string, contenu: string): Observable<{ message: string; ticket: Ticket }> {
    return this.http.post<{ message: string; ticket: Ticket }>(`${this.apiUrl}/${id}/comment`, { contenu });
  }

  requestCloseTicket(id: string): Observable<{ message: string; ticket: Ticket }> {
    return this.http.post<{ message: string; ticket: Ticket }>(`${this.apiUrl}/${id}/request-close`, {});
  }

  deleteTicket(id: string): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.apiUrl}/${id}`);
  }

  getAssignedTickets(): Observable<Ticket[]> {
    return this.http.get<Ticket[]>(`${this.apiUrl}/assigned-to-me`);
  }

 updateTicketStatus(ticketId: string, status: 'A_FAIRE' | 'EN_COURS' | 'TERMINE'): Observable<Ticket> {
  return this.http.patch<Ticket>(`${this.apiUrl}/${ticketId}/updateStatus`, { status });
}



}