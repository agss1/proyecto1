import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Inicios } from './inicios';

describe('Inicios', () => {
  let component: Inicios;
  let fixture: ComponentFixture<Inicios>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Inicios],
    }).compileComponents();

    fixture = TestBed.createComponent(Inicios);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
