import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProfesseursListComponent } from './professeurs-list.component';

describe('ProfesseursListComponent', () => {
  let component: ProfesseursListComponent;
  let fixture: ComponentFixture<ProfesseursListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfesseursListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProfesseursListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
