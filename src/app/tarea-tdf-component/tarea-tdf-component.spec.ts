import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TareaTdfComponent } from './tarea-tdf-component';

describe('TareaTdfComponent', () => {
  let component: TareaTdfComponent;
  let fixture: ComponentFixture<TareaTdfComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TareaTdfComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TareaTdfComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
