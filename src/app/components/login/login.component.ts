import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [CommonModule, FormsModule, NgbModule],
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.scss']
})
export class LoginComponent {
    username = signal<string>('');  // Signal for username
    password = signal<string>('');  // Signal for password

    constructor(private api: ApiService, private router: Router) {}

    login() {
        console.log('Username:', this.username());
        console.log('Password:', this.password());
        this.api.login(this.username(), this.password()).subscribe({
            next: (response) => {
                console.log('Login response:', response);
                this.api.setToken(response.token);
                this.router.navigate(['/dashboard']);
            },
            error: (err) => {
                console.error('Login error:', err);
                alert('Erreur de login: ' + err.message);
            }
        });
    }
}