import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DotnetMasterComponent } from './dotnet-master.component';

describe('DotnetMasterComponent', () => {
  let component: DotnetMasterComponent;
  let fixture: ComponentFixture<DotnetMasterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DotnetMasterComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DotnetMasterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
