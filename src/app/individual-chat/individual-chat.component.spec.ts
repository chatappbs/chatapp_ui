import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, provideRouter } from '@angular/router';

import { IndividualChatComponent } from './individual-chat.component';

describe('IndividualChatComponent', () => {
  let component: IndividualChatComponent;
  let fixture: ComponentFixture<IndividualChatComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: {
                get: () => 'Priya Sharma',
              },
            },
          },
        },
      ],
    });

    fixture = TestBed.createComponent(IndividualChatComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
