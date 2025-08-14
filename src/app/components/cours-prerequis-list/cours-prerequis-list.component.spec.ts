import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CoursPrerequisListComponent } from './cours-prerequis-list.component';

describe('CoursPrerequisListComponent', () => {
  let component: CoursPrerequisListComponent;
  let fixture: ComponentFixture<CoursPrerequisListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CoursPrerequisListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CoursPrerequisListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
