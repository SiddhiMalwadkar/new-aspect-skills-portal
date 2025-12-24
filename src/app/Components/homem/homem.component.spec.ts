import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomemComponent } from './homem.component';

describe('HomemComponent', () => {
  let component: HomemComponent;
  let fixture: ComponentFixture<HomemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomemComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(HomemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
