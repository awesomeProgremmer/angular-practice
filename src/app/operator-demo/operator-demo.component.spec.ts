import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OperatorDemoComponent } from './operator-demo.component';

describe('OperatorDemoComponent', () => {
  let component: OperatorDemoComponent;
  let fixture: ComponentFixture<OperatorDemoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OperatorDemoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OperatorDemoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
