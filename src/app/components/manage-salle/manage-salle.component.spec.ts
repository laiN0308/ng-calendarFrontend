import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageSalleComponent } from './manage-salle.component';

describe('ManageSalleComponent', () => {
  let component: ManageSalleComponent;
  let fixture: ComponentFixture<ManageSalleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManageSalleComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManageSalleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
