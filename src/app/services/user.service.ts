import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = 'https://projetnodejsback.onrender.com/users';
  private backendUrl = 'https://projetnodejsback.onrender.com';

  constructor(private http: HttpClient) { }

  getSupportAgents(): Observable<{ supportAgents: User[] }> {
    return this.http.get<{ supportAgents: User[] }>(`${this.apiUrl}/support-agents`);
  }
  getPhotoUrl(photoPath: string | undefined): string {
    if (!photoPath) {
      return 'images/placeholder-user.png';
    }
    return this.backendUrl + photoPath;
  }

  getAllUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl);
  }


  getEmployees(): Observable<User[]> {
    return this.http.get<User[]>(`${this.apiUrl}/employees`);
  }

  getAdministrators(): Observable<User[]> {
    return this.http.get<User[]>(`${this.apiUrl}/administrators`);
  }
  getAgents(): Observable<User[]> {
    return this.http.get<{ supportAgents: User[] }>(`${this.apiUrl}/agents`)
      .pipe(
        map(response => response.supportAgents) 
      );
  }

  getUserById(id: string): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/${id}`);
  }

  createUser(user: User, photoFile?: File): Observable<User> {
    const formData = new FormData();

    formData.append('nom', user.nom);
    formData.append('prenom', user.prenom);
    formData.append('email', user.email);
    formData.append('password', user.password);
    formData.append('poste', user.poste);
    formData.append('role', user.role);
    formData.append('status', user.status ? 'true' : 'false');

    if (photoFile) {
      formData.append('photo', photoFile);
    }
    
    return this.http.post<User>(this.apiUrl, formData);
  }

  updateUser(id: string, user: User, photoFile?: File): Observable<User> {
   
    if (photoFile) {
      const formData = new FormData();

      Object.keys(user).forEach(key => {
        if (user[key] !== null && user[key] !== undefined) {
          formData.append(key, user[key]);
        }
      });
      formData.append('photo', photoFile);
      return this.http.put<User>(`${this.apiUrl}/${id}`, formData);
    } else {
      return this.http.put<User>(`${this.apiUrl}/${id}`, user);
    }
  }

  deleteUser(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  updateUserStatus(id: string, status: boolean): Observable<User> {
    return this.http.patch<User>(`${this.apiUrl}/${id}/status`, { status });
  }
}