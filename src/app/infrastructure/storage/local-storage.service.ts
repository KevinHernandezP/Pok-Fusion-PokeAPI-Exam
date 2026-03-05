import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class LocalStorageService {
  private isBrowser(): boolean {
    return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
  }

  setItem<T>(key: string, value: T): Observable<void> {
    if (this.isBrowser()) {
      localStorage.setItem(key, JSON.stringify(value));
    }
    return of(void 0);
  }

  getItem<T>(key: string): Observable<T | null> {
    if (!this.isBrowser()) {
      return of(null);
    }

    const item = localStorage.getItem(key);
    return of(item ? JSON.parse(item) : null);
  }

  removeItem(key: string): Observable<void> {
    if (this.isBrowser()) {
      localStorage.removeItem(key);
    }
    return of(void 0);
  }
}
