import { Component, OnInit, Renderer2 } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router} from '@angular/router';

@Component({
  selector: 'app-terms',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './terms.component.html',
  styleUrls: ['./terms.component.scss']
})
export class TermsComponent implements OnInit {
  darkMode: boolean = false;

  constructor(
    private renderer: Renderer2,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Vérifier le thème stocké
    const mode = localStorage.getItem('theme');
    if (mode === 'dark') {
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

  goBack(): void {
    this.router.navigate(['/']);
  }
}