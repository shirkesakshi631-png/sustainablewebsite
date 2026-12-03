import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SERVER_URL } from '../config/configuration';
import { User } from '../models/user'; // <-- check if your User model is here, if not tell me

@Injectable({
  providedIn: 'root'
})
export class UserServices {

  constructor(private http: HttpClient) { }

  register(user: User): Observable<any> {
    return this.http.post<any>(SERVER_URL + "/auth/register", user)
  }

  login(user: User): Observable<any> {
    return this.http.post<any>(SERVER_URL + "/auth/login", user)
  }
  allusers():Observable<any>
  {
    return this.http.get(SERVER_URL+"/auth/users")
  }
  
  searchuser(email:any):Observable<any>
  {
    return this.http.get(SERVER_URL+"/auth/users" +email)
  }

}
