import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Chacaras } from './chacaras';

describe('Chacaras', () => {
  let component: Chacaras;
  let fixture: ComponentFixture<Chacaras>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Chacaras]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Chacaras);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
