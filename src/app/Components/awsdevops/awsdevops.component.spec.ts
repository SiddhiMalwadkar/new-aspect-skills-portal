import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AwsdevopsComponent } from './awsdevops.component';

describe('AwsdevopsComponent', () => {
  let component: AwsdevopsComponent;
  let fixture: ComponentFixture<AwsdevopsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AwsdevopsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AwsdevopsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
