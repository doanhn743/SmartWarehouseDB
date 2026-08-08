import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, shareReplay } from 'rxjs';
import { GLOBAL_IP } from './db.cfg';


export interface SignUser {
  id: number;
  fullName: string;
  role: string;
}

export interface signUserData {
  token: string;
  user: SignUser;
}

export interface SignUserResponse {
  status: string;
  message: string;
  data: signUserData;
}

@Injectable({
  providedIn: 'root',
})
export class SignService {

  private readonly userSubject$ = new BehaviorSubject<SignUser | null>(null);
  private readonly tokenSubject$ = new BehaviorSubject<string | null>(null);

  public user$ = this.userSubject$.asObservable().pipe(shareReplay({bufferSize: 1, refCount: true})); 
  public token$ = this.tokenSubject$.asObservable().pipe(shareReplay({bufferSize: 1, refCount: true}));
  
  constructor(private http: HttpClient) {}

  public setUser(user: SignUser)
  {
    this.userSubject$.next(user);
  }

  public getUser(): SignUser {
    return this.userSubject$.value as SignUser;
  }

  public setToken(token: string) {
    this.tokenSubject$.next(token);
  }

  public getToken(): string {
    return this.tokenSubject$.value as string;
  }

  private readonly API = `${GLOBAL_IP}/auth`;

  login(username: string, password: string): Observable<SignUserResponse> {
    console.log('Login request:', { username, password }); // Debug
    return this.http.post<SignUserResponse>(
      `${this.API}/login`,
      {
        username,
        password
      }
    );
  }
}
