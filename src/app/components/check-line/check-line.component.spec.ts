import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CheckLineComponent } from './check-line.component';

describe('CheckLineComponent', () => {
  let component: CheckLineComponent;
  let fixture: ComponentFixture<CheckLineComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CheckLineComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CheckLineComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
