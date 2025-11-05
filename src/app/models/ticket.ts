import { TicketCategorie } from "../enums/TicketCategorie";
import { Commentaire } from "./commentaire";
import { User } from "./user";

export class Ticket {
  _id: string;
  titre: string;
  description: string;
  dateCreation: Date;
  priorite: 'HAUTE' | 'MOYENNE' | 'FAIBLE'; 
  status: 'A_FAIRE' | 'EN_COURS' | 'TERMINE';
  dateCloture?: Date;
  categorie: TicketCategorie;
  createur: User;
  agentAssigne?: User;
  commentaires: Commentaire[];
 
  constructor(data?: Partial<Ticket>) {
    this._id = data?._id || '';
    this.titre = data?.titre || '';
    this.description = data?.description || '';
    this.dateCreation = data?.dateCreation ? new Date(data.dateCreation) : new Date();
    this.priorite = data?.priorite || 'HAUTE';
    this.status = data?.status || 'TERMINE';
    this.dateCloture = data?.dateCloture ? new Date(data.dateCloture) : undefined;
    this.categorie = data?.categorie || TicketCategorie.AUTRES;
    this.createur = data?.createur || { _id: '', role: '', nom:'', prenom: '', poste: '', email:'',password: '' ,photo:'',status:true };
    this.agentAssigne = data?.agentAssigne;
    this.commentaires = data?.commentaires || [];
  }
}


