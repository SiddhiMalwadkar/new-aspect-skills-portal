import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JavafullstackMasterComponent } from './javafullstack-master.component';

describe('JavafullstackMasterComponent', () => {
  let component: JavafullstackMasterComponent;
  let fixture: ComponentFixture<JavafullstackMasterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JavafullstackMasterComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(JavafullstackMasterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
