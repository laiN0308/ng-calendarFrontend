import { Routes } from '@angular/router';
import { LandingpageComponent } from './components/auth/landingpage/landingpage.component';
import { LoginComponent } from './components/login/login.component';
import { SignupComponent } from './components/auth/signup/signup.component';
import { ProgrammerSeancesComponent } from './components/programmer-seances/programmer-seances.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { CalendrierViewComponent } from './components/calendar-view/calendar-view.component';
import { authGuard } from './guards/auth.guard';
import { CoursListComponent } from './components/cours-list/cours-list.component';
import { CoursPrerequisListComponent } from './components/cours-prerequis-list/cours-prerequis-list.component';
import { FacultesListComponent } from './components/facultes-list/facultes-list.component';
import { ManageCoursPrerequisComponent } from './components/manage-cours-prerequis/manage-cours-prerequis.component';
import { ManageCoursComponent } from './components/manage-cours/manage-cours.component';
import { ManageFaculteComponent } from './components/manage-faculte/manage-faculte.component';
import { ManageProfesseurComponent } from './components/manage-professeur/manage-professeur.component';
import { ManageSalleComponent } from './components/manage-salle/manage-salle.component';
import { ProfesseursListComponent } from './components/professeurs-list/professeurs-list.component';
import { SallesListComponent } from './components/salles-list/salles-list.component';
import { TermsComponent } from './components/layout/terms/terms.component';
import { PrivacyPolicyComponent } from './components/layout/privacy-policy/privacy-policy.component';

export const routes: Routes = [
  { path: '', component: LandingpageComponent },
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] },
  { path: 'programmer-seances', component: ProgrammerSeancesComponent, canActivate: [authGuard] },
  { path: 'calendrier', component: CalendrierViewComponent, canActivate: [authGuard] },
 { path: 'cours', component: CoursListComponent },
{ path: 'manage-cours', component: ManageCoursComponent },
{ path: 'manage-cours/:id', component: ManageCoursComponent },
{ path: 'professeurs', component: ProfesseursListComponent },
{ path: 'manage-professeur', component: ManageProfesseurComponent },
{ path: 'manage-professeur/:id', component: ManageProfesseurComponent },
{ path: 'salles', component: SallesListComponent },
{ path: 'manage-salle', component: ManageSalleComponent },
{ path: 'manage-salle/:id', component: ManageSalleComponent },
{ path: 'facultes', component: FacultesListComponent },
{ path: 'manage-faculte', component: ManageFaculteComponent },
{ path: 'manage-faculte/:id', component: ManageFaculteComponent },
{ path: 'cours-prerequis', component: CoursPrerequisListComponent },
{ path: 'manage-cours-prerequis', component: ManageCoursPrerequisComponent },
{ path: 'manage-cours-prerequis/:id', component: ManageCoursPrerequisComponent },
{ path: 'terms', component: TermsComponent },
{ path: 'privacy-policy', component: PrivacyPolicyComponent },
  // { path: '', redirectTo: '/login', pathMatch: 'full' }
];