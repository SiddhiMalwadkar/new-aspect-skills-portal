import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FecComponent } from './fec.component';

describe('FecComponent', () => {
  let component: FecComponent;
  let fixture: ComponentFixture<FecComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FecComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(FecComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
