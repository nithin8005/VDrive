import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Passanger } from './passenger';

describe('Passanger', () => {
  let component: Passanger;
  let fixture: ComponentFixture<Passanger>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Passanger]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Passanger);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
