import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { EnvironmentService } from './environment.service';
import { LoginModel } from '../models/login.model';
import { Observable } from 'rxjs';
import { UserModel } from '../models/user.model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(private http: HttpClient, private env: EnvironmentService) {}

  login(login: LoginModel): Observable<UserModel> {
    const url = `${this.env.gethostUrl()}/auth/login`;
    let params = new HttpParams().set('email', login.email).set('senha', login.senha);

    debugger;

    return this.http.post<UserModel>(url, null, { params });
  }
}
