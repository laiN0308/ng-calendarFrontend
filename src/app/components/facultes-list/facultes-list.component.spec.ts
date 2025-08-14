import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FacultesListComponent } from './facultes-list.component';

describe('FacultesListComponent', () => {
  let component: FacultesListComponent;
  let fixture: ComponentFixture<FacultesListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FacultesListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FacultesListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
