export class User {
    _id: string;
    role: string;
    nom:string;
    prenom:string;
    poste:string;
    email: string;
    password: string;
    status:boolean;
    photo:string;
    
    constructor(data?: Partial<User>) {
      this._id = data?._id || '';
      this.role = data?.role || '';
      this.nom = data?.nom || '';
      this.prenom = data?.prenom || '';
      this.poste = data?.poste || '';
      this.email = data?.email || '';
      this.password = data?.password || ''
      this.status = data?.status || true;
      this.photo = data?.photo || '';
    }
    
  } 