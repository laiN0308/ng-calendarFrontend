import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../../services/api.service';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
    selector: 'app-signup',
    standalone: true,
    imports: [CommonModule, FormsModule, NgbModule],
    templateUrl: './signup.component.html',
    styleUrls: ['./signup.component.scss']
})
export class SignupComponent {
    firstName = signal<string>('');
    lastName = signal<string>('');
    email = signal<string>('');
    username = signal<string>('');
    password = signal<string>('');
    confirmPassword = signal<string>('');
    acceptTerms = signal<boolean>(false);
    showPassword = signal<boolean>(false);
    showConfirmPassword = signal<boolean>(false);

    constructor(private api: ApiService, private router: Router) {}

    togglePasswordVisibility() {
        this.showPassword.set(!this.showPassword());
    }

    toggleConfirmPasswordVisibility() {
        this.showConfirmPassword.set(!this.showConfirmPassword());
    }

    passwordsMatch(): boolean {
        return this.password() === this.confirmPassword();
    }

    isFormValid(): boolean {
        return this.firstName().length > 0 &&
               this.lastName().length > 0 &&
               this.email().length > 0 &&
               this.username().length > 0 &&
               this.password().length >= 6 &&
               this.passwordsMatch() &&
               this.acceptTerms();
    }

    signup() {
        if (!this.isFormValid()) {
            alert('Veuillez remplir tous les champs correctement et accepter les conditions.');
            return;
        }

        const signupData = {
            firstName: this.firstName(),
            lastName: this.lastName(),
            email: this.email(),
            username: this.username(),
            password: this.password()
        };

        console.log('Signup data:', signupData);
        
        // Simuler l'appel API (remplacez par votre vraie logique)
        // this.api.signup(signupData).subscribe({
        //     next: (response) => {
        //         console.log('Signup response:', response);
        //         alert('Inscription réussie ! Vous pouvez maintenant vous connecter.');
        //         this.router.navigate(['/login']);
        //     },
        //     error: (err) => {
        //         console.error('Signup error:', err);
        //         alert('Erreur lors de l\'inscription: ' + (err.message || 'Erreur inconnue'));
        //     }
        // });
    }

    goToLogin() {
        this.router.navigate(['/login']);
    }
}