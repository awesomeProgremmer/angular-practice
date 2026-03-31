import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegistrationReactiveComponent } from './registration-reactive.component';

describe('RegistrationReactiveComponent', () => {
  let component: RegistrationReactiveComponent;
  let fixture: ComponentFixture<RegistrationReactiveComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistrationReactiveComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegistrationReactiveComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
