import { Component, Renderer2, OnInit } from '@angular/core';
import { Router, RouterLinkActive, RouterLink  } from '@angular/router';

@Component({
  selector: 'app-landingpage',
  // imports: [RouterLinkActive, RouterLink],
  templateUrl: './landingpage.component.html',
  styleUrls: ['./landingpage.component.scss']
})
export class LandingpageComponent implements OnInit {

  darkMode: boolean = false;

  constructor(private renderer: Renderer2
    , private router: Router
    
  ) {}

  ngOnInit(): void {
    // Initialisation du mode (optionnel: lire localStorage)
    const mode = localStorage.getItem('theme');
    if(mode === 'dark') {
      this.enableDarkMode();
    }
  }

  toggleDarkMode(): void {
    this.darkMode ? this.disableDarkMode() : this.enableDarkMode();
  }

  enableDarkMode(): void {
    this.renderer.addClass(document.body, 'dark-mode');
    this.darkMode = true;
    localStorage.setItem('theme', 'dark');
  }

  disableDarkMode(): void {
    this.renderer.removeClass(document.body, 'dark-mode');
    this.darkMode = false;
    localStorage.setItem('theme', 'light');
  }

  goToSignup(): void {
    // exemple redirection
    this.router.navigate(['/signup']);
  }

  goToLogin(): void {
    // exemple redirection
    this.router.navigate(['/login']);
  }

  OpenTerms () {
    this.router.navigate(['/terms']).catch((err: unknown)=> {
      console.error('Navigation to Terms failed:', err);
    });
}
OpenPolicy () {
    this.router.navigate(['/privacy-policy']).catch((err: unknown)=> {
      console.error('Navigation to Policy privacy failed:', err);
    });
}
}
