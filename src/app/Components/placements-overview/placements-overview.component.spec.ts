import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlacementsOverviewComponent } from './placements-overview.component';

describe('PlacementsOverviewComponent', () => {
  let component: PlacementsOverviewComponent;
  let fixture: ComponentFixture<PlacementsOverviewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlacementsOverviewComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PlacementsOverviewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
