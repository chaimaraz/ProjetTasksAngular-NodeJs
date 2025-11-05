import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { User } from '../../../models/user';
import { UserService } from '../../../services/user.service';
import { Router } from '@angular/router';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css']
})
export class UsersComponent implements OnInit {
  allUsers: User[] = [];
  employees: User[] = [];
  supportAgents: User[] = [];
  administrators: User[] = [];
  activeTab: string = 'navpills-1';
  viewMode: string = 'list';

  showUserFormModal = false;
  showDeleteConfirmModal = false;
  userForm: FormGroup;
  formMode: 'add' | 'edit' = 'add';
  currentUserId: string = '';
  
  
  userToDelete: User | null = null;

  


  constructor(
    public userService: UserService,
    private router: Router,
    private fb: FormBuilder
  ) {
    
    this.userForm = this.fb.group({
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      poste: ['', Validators.required],
      role: ['employee', Validators.required],
      status: [true],
      photo: ['']
    });
  }

  ngOnInit(): void {
    this.loadAllUsers();
    this.loadEmployees();
    this.loadSupportAgents();
    this.loadAdministrators();
  }


  loadAllUsers(): void {
    this.userService.getAllUsers().subscribe({
      next: (users) => {
        this.allUsers = users;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des utilisateurs', error);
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

  loadSupportAgents(): void {
    this.userService.getAgents().subscribe({
      next: (users) => {
        this.supportAgents = users;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des agents de support', error);
      }
    });
  }

  loadAdministrators(): void {
    this.userService.getAdministrators().subscribe({
      next: (users) => {
        this.administrators = users;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des administrateurs', error);
      }
    });
  }

  setActiveTab(tabId: string): void {
    this.activeTab = tabId;
  }

  setViewMode(mode: string): void {
    this.viewMode = mode;
  }

  openAddUserModal(): void {
    this.formMode = 'add';
    this.userForm.reset({
      nom: '',
      prenom: '',
      email: '',
      password: '',
      poste: '',
      role: 'Employe',
      status: true,
      photo: ''
    });
    
    this.userForm.get('password')?.setValidators([Validators.required]);
    this.userForm.get('password')?.updateValueAndValidity();
    
    this.showUserFormModal = true;
    

    document.body.style.overflow = 'hidden';
  }

  openEditUserModal(userId: string): void {
    this.formMode = 'edit';
    this.currentUserId = userId;
    this.userService.getUserById(userId).subscribe({
      next: (user) => {
        this.userForm.patchValue({
          nom: user.nom,
          prenom: user.prenom,
          email: user.email,
          poste: user.poste,
          role: user.role,
          status: user.status,
          photo: user.photo || ''
        });
        
        this.userForm.get('password')?.clearValidators();
        this.userForm.get('password')?.updateValueAndValidity();
        
        this.showUserFormModal = true;
        document.body.style.overflow = 'hidden';
      },
      error: (error) => {
        console.error('Erreur lors de la récupération des données utilisateur', error);
      }
    });
  }

  openDeleteConfirmModal(user: User): void {
    this.userToDelete = user;
    this.showDeleteConfirmModal = true;
    
    document.body.style.overflow = 'hidden';
  }

  closeModals(): void {
    this.showUserFormModal = false;
    this.showDeleteConfirmModal = false;
    
    document.body.style.overflow = '';
  }

  saveUser(): void {
    if (this.userForm.invalid) {
      return;
    }
  
    const userData = this.userForm.value;
    this.userService.createUser(userData, this.selectedFile).subscribe({
      next: () => {
        this.closeModals();
        this.refreshAllData();
      },
      error: (error) => {
        console.error('Erreur lors de la création de l\'utilisateur', error);
      }
    });
  }
  
  updateUser(): void {
    if (this.userForm.invalid) {
      return;
    }
    
    const userData = this.userForm.value;
    
    
    if (!this.currentUserId) {
      console.error('ID utilisateur manquant');
      return;
    }
    
    this.userService.updateUser(this.currentUserId, userData, this.selectedFile).subscribe({
      next: () => {
        this.closeModals();
        this.refreshAllData();
      },
      error: (error) => {
        console.error('Erreur lors de la modification de l\'utilisateur', error);
      }
    });
  }
  removePhoto(): void {
  }
  confirmDeleteUser(): void {
    if (this.userToDelete) {
      this.userService.deleteUser(this.userToDelete._id).subscribe({
        next: () => {
          this.closeModals();
          this.refreshAllData();
        },
        error: (error) => {
          console.error('Erreur lors de la suppression de l\'utilisateur', error);
        }
      });
    }
  }

  refreshAllData(): void {
    this.loadAllUsers();
    this.loadEmployees();
    this.loadSupportAgents();
    this.loadAdministrators();
  }

  addNewUser(): void {
    this.openAddUserModal();
  }

  editUser(userId: string): void {
    this.openEditUserModal(userId);
  }

  deleteUser(userId: string): void {
    const user = this.allUsers.find(u => u._id === userId);
    if (user) {
      this.openDeleteConfirmModal(user);
    }
  }

  updateUserStatus(userId: string, currentStatus: boolean): void {
    this.userService.updateUserStatus(userId, !currentStatus).subscribe({
      next: () => {
        this.refreshAllData();
      },
      error: (error) => {
        console.error('Erreur lors de la mise à jour du statut', error);
      }
    });
  }

 
  getFormControlError(controlName: string): string {
    const control = this.userForm.get(controlName);
    if (control?.touched && control?.invalid) {
      if (control.errors?.['required']) {
        return 'Ce champ est requis';
      }
      if (control.errors?.['email']) {
        return 'Veuillez entrer une adresse email valide';
      }
    }
    return '';
  }

  selectedFile: File | null = null;

  onFileSelected(event: any): void {
    if (event.target.files.length > 0) {
      this.selectedFile = event.target.files[0];      
      const reader = new FileReader();
      reader.onload = (e) => {
        this.userForm.patchValue({
          photoPreview: e.target?.result
        });
      };
      reader.readAsDataURL(this.selectedFile);
    }
  }
  

  stopPropagation(event: Event): void {
    event.stopPropagation();
  }
}