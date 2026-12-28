import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import type { Observable } from 'rxjs';
import { tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private authenticated = false;

  login(email: string, password: string): Observable<void> {
    return this.http.post<void>('http://localhost:5000/auth/login', { email, password }).pipe(
      tap(() => {
        this.authenticated = true;
      }),
    );
  }

  isAuthenticated(): boolean {
    return this.authenticated;
  }
}
