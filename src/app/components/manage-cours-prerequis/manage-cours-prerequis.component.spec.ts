import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageCoursPrerequisComponent } from './manage-cours-prerequis.component';

describe('ManageCoursPrerequisComponent', () => {
  let component: ManageCoursPrerequisComponent;
  let fixture: ComponentFixture<ManageCoursPrerequisComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManageCoursPrerequisComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManageCoursPrerequisComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
