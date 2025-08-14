import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageProfesseurComponent } from './manage-professeur.component';

describe('ManageProfesseurComponent', () => {
  let component: ManageProfesseurComponent;
  let fixture: ComponentFixture<ManageProfesseurComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManageProfesseurComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManageProfesseurComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
