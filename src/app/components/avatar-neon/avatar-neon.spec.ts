import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AvatarNeon } from './avatar-neon';

describe('AvatarNeon', () => {
  let component: AvatarNeon;
  let fixture: ComponentFixture<AvatarNeon>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AvatarNeon],
    }).compileComponents();

    fixture = TestBed.createComponent(AvatarNeon);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
