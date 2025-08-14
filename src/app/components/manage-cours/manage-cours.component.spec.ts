import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageCoursComponent } from './manage-cours.component';

describe('ManageCoursComponent', () => {
  let component: ManageCoursComponent;
  let fixture: ComponentFixture<ManageCoursComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManageCoursComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManageCoursComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
