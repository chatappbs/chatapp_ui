import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';

import { ChatdashboardComponent } from './chatdashboard.component';

describe('ChatdashboardComponent', () => {
  let component: ChatdashboardComponent;
  let fixture: ComponentFixture<ChatdashboardComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([])],
    });

    fixture = TestBed.createComponent(ChatdashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should navigate to individual chat when a chat is selected', () => {
    const router = TestBed.inject(Router);
    const navigateSpy = vi.spyOn(router, 'navigate');

    component.openChat(component.chats[0]);

    expect(navigateSpy).toHaveBeenCalledWith(['/individual-chat', 'Priya Sharma']);
  });
});
