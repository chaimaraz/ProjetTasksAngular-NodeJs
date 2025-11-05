import { User } from "./user";

export class Commentaire {
    contenu: string;
    dateCreation: Date;
    auteur: User;
  
    constructor(data?: Partial<Commentaire>) {
      this.contenu = data?.contenu || '';
      this.dateCreation = data?.dateCreation ? new Date(data.dateCreation) : new Date();
      this.auteur = data?.auteur || new User();
    }
  }
  