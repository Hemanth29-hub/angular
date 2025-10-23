import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PagenotpoundComponent } from './pagenotpound.component';

describe('PagenotpoundComponent', () => {
  let component: PagenotpoundComponent;
  let fixture: ComponentFixture<PagenotpoundComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PagenotpoundComponent]
    });
    fixture = TestBed.createComponent(PagenotpoundComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
