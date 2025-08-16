import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Client } from '../model/class/client';
import { environment } from '../../environments/environment.development';
import { APIResponseModel } from '../model/interface/role';
import { constant } from '../constant/constant';

@Injectable({
  providedIn: 'root'
})
export class ClientService {

  constructor(private http : HttpClient) { }

  getAllClients() : Observable<APIResponseModel> {
    return this.http.get<APIResponseModel>(environment.API_URL + constant.API_METHOD.GET_ALL_CLIENT)
  }

  getAllUser(){
    return this.http.get('https://jsonplaceholder.typicode.com/users');
  }

  getAllEmployee(): Observable<APIResponseModel> {
    return this.http.get<APIResponseModel>(environment.API_URL + constant.API_METHOD.GET_ALL_EMP)
  }
  
  getAllClientProjects() : Observable<APIResponseModel> {
    return this.http.get<APIResponseModel>(environment.API_URL + constant.API_METHOD.GET_ALL_CLIENTPROJECTS)
  }

  addUpdate(obj : Client) : Observable<APIResponseModel> {
    return this.http.post<APIResponseModel>(environment.API_URL + 'AddUpdateClient', obj)
  }

  deleteClientById(id:number) : Observable<APIResponseModel> {
    return this.http.delete<APIResponseModel>(environment.API_URL + 'DeleteClientByClientId?clientId=' + id)
  }

  addClientProjectUpdate(obj : Client) : Observable<APIResponseModel> {
    return this.http.post<APIResponseModel>(environment.API_URL + 'AddUpdateClientProject', obj)
  }
}
