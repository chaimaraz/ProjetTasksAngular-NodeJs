import { Component, OnInit } from '@angular/core';
import { Ticket } from '../../../models/ticket';
import { TicketService } from '../../../services/ticket.service';
import { CommonModule } from '@angular/common';
import { TicketCategorie
  
 } from '../../../enums/TicketCategorie';
import { CdkDragDrop, DragDropModule, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';
import { UserService } from '../../../services/user.service';
import { FormsModule } from '@angular/forms';
import { TcketPriorite } from '../../../enums/TicketPriorite';
import { User } from '../../../models/user';

@Component({
  selector: 'app-lst-tickets-agent',
  standalone: true,
  imports: [CommonModule, DragDropModule, FormsModule],
  templateUrl: './lst-tickets-agent.component.html',
  styleUrl: './lst-tickets-agent.component.css'
})
export class LstTicketsAgentComponent implements OnInit {
  tickets: Ticket[] = [];
  ticketsAFaire: Ticket[] = [];
  ticketsEnCours: Ticket[] = [];
  ticketsTermines: Ticket[] = [];
  ticketsRevises: Ticket[] = [];
  photos: any[]=[];
  employees : User[]=[];
  prioriteFilter: string = '';
  categorieFilter: string = '';
  createurFilter: string = '';
  agents: any[] = [];
  priorites = Object.values(TcketPriorite);
  categories = Object.values(TicketCategorie);
 
  showModal = false;
  selectedTicket: Ticket | null = null;
  isLoadingTicket = false;
  
  constructor(public userService: UserService, private ticketService: TicketService) { }

  ngOnInit(): void {
    this.loadTickets();
    this.loadAgents();
    this.loadphotos();
  }

  loadTickets(): void {
    this.ticketService.getAgentTickets().subscribe({
      next: (tickets) => {
        this.tickets = tickets;
        this.applyFilters();
      },
      error: (error) => {
        console.error('Erreur lors du chargement des tickets', error);
      }
    });
  }

  loadphotos(): void {
    this.ticketService.getPhotosCreateurs().subscribe({
      next: (tickets) => {
        this.photos = tickets;
      console.log("photos", this.photos)
      },
      error: (error) => {
        console.error('Erreur lors du chargement des tickets', error);
      }
    });
  }
  loadEmployees(): void {
    this.userService.getEmployees().subscribe({
      next: (users) => {
        this.employees = users;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des employés', error);
      }
    });
  }

  loadAgents(): void {
    this.userService.getEmployees().subscribe({
      next: (agents) => {
        this.agents = agents;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des agents', error);
      }
    });
  }

  filterTickets(): void {
    this.ticketsAFaire = this.tickets.filter(ticket => ticket.status === 'A_FAIRE');
    this.ticketsEnCours = this.tickets.filter(ticket => ticket.status === 'EN_COURS');
    this.ticketsTermines = this.tickets.filter(ticket => ticket.status === 'TERMINE');
    this.ticketsRevises = this.tickets.filter(ticket => 
      ticket.status === 'TERMINE' && ticket.commentaires.length > 0);
  }

  applyFilters(): void {
    
    let filteredTickets = [...this.tickets];
    
    if (this.prioriteFilter) {
      filteredTickets = filteredTickets.filter(ticket => ticket.priorite === this.prioriteFilter);
    }
    
    if (this.categorieFilter) {
      filteredTickets = filteredTickets.filter(ticket => ticket.categorie === this.categorieFilter);
    }
    if (this.createurFilter) {
      if (this.createurFilter === 'none') {
        filteredTickets = filteredTickets.filter(ticket => !ticket.createur);
      } else {
        filteredTickets = filteredTickets.filter(ticket => 
          ticket.createur && ticket.createur._id === this.createurFilter);
      }
    }
    this.ticketsAFaire = filteredTickets.filter(ticket => ticket.status === 'A_FAIRE');
    this.ticketsEnCours = filteredTickets.filter(ticket => ticket.status === 'EN_COURS');
    this.ticketsTermines = filteredTickets.filter(ticket => ticket.status === 'TERMINE');
  }

  resetFilters(): void {
    this.prioriteFilter = '';
    this.categorieFilter = '';
    this.createurFilter = '';
    this.filterTickets(); 
  }


  onFilterChange(): void {
    this.applyFilters();
  }

  getPrioriteClass(priorite: string): string {
    switch(priorite) {
      case 'HAUTE': return 'btn-danger';
      case 'MOYENNE': return 'btn-warning';
      case 'FAIBLE': return 'btn-success';
      default: return 'btn-secondary';
    }
  }

  calculateProgress(ticket: Ticket): number {
    switch(ticket.status) {
      case 'A_FAIRE': return 25;
      case 'EN_COURS': return 60;
      case 'TERMINE': return 100;
      default: return 0;
    }
  }
  getCategorieColorClass(categorie: string | TicketCategorie): string {
    let categorieKey: string | undefined;
    
    if (Object.values(TicketCategorie).includes(categorie as TicketCategorie)) {
      categorieKey = Object.keys(TicketCategorie).find(key => 
        TicketCategorie[key as keyof typeof TicketCategorie] === categorie
      );
    } else if (Object.keys(TicketCategorie).includes(categorie as string)) {
      categorieKey = categorie as string;
    }
    
    switch (categorieKey) {
      case 'LOGISTIQUE':
        return 'btn-primary';
      case 'JIRA':
        return 'btn-success';
      case 'MATERIEL':
        return 'btn-danger'; 
      case 'LOGICIEL':
        return 'btn-warning'; 
      case 'RESEAU_INTERNET':
        return 'btn-info'; 
      case 'MESSAGERIE_COMMUNICATION':
        return 'btn-secondary'; 
      case 'ACCES_SECURITE':
        return 'btn-dark';
      case 'IMPRESSION_SCANNER':
        return 'btn-light text-dark';
      case 'AUTRES':
        return 'btn-outline-secondary'; 
      default:
        return 'btn-info';
    }
  }
  
  getCategorieLabel(categorie: string | TicketCategorie): string {
    if (Object.values(TicketCategorie).includes(categorie as TicketCategorie)) {
      return categorie as string;
    }
    if (Object.keys(TicketCategorie).includes(categorie as string)) {
      return TicketCategorie[categorie as keyof typeof TicketCategorie];
    }
    return categorie as string;
  }
  openTicketDetails(ticket: Ticket): void {
    this.isLoadingTicket = true;
    this.ticketService.getTicketById(ticket._id).subscribe({
      next: (ticketDetails) => {
        this.selectedTicket = ticketDetails;
        this.showModal = true;
        this.isLoadingTicket = false;
      },
      error: (error) => {
        console.error('Erreur lors de la récupération des détails du ticket', error);
        this.isLoadingTicket = false;
      }
    });
  }
  closeModal(): void {
    this.showModal = false;
    this.selectedTicket = null;
  }
  preventModalClose(event: Event): void {
    event.stopPropagation();
  }

  drop(event: CdkDragDrop<Ticket[]>) {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex,
      );
      const ticket = event.container.data[event.currentIndex];
      let newStatus: 'A_FAIRE' | 'EN_COURS' | 'TERMINE';

      if (event.container.id === 'ticketsAFaire') {
        newStatus = 'A_FAIRE';
      } else if (event.container.id === 'ticketsEnCours') {
        newStatus = 'EN_COURS';
      } else {
        newStatus = 'TERMINE';
        ticket.dateCloture = new Date();
      }
      if (ticket.status !== newStatus) {
        ticket.status = newStatus;
        this.updateTicketStatus(ticket);
      }
    }
  }
  updateTicketStatus(ticket: Ticket): void {
    this.ticketService.updateTicketStatus(ticket._id, ticket.status).subscribe({
      next: (updatedTicket) => {
        console.log('Ticket mis à jour avec succès', updatedTicket);
      },
      error: (error) => {
        console.error('Erreur lors de la mise à jour du ticket', error);
        this.loadTickets();
      }
    });
  }
}