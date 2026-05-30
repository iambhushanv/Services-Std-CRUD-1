import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StdDahsboardComponent } from './std-dahsboard.component';

describe('StdDahsboardComponent', () => {
  let component: StdDahsboardComponent;
  let fixture: ComponentFixture<StdDahsboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StdDahsboardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StdDahsboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
