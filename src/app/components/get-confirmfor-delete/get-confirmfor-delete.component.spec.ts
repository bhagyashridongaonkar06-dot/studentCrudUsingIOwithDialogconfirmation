import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetConfirmforDeleteComponent } from './get-confirmfor-delete.component';

describe('GetConfirmforDeleteComponent', () => {
  let component: GetConfirmforDeleteComponent;
  let fixture: ComponentFixture<GetConfirmforDeleteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GetConfirmforDeleteComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GetConfirmforDeleteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
