import { Component, inject, OnInit } from '@angular/core';
import { Client } from '../../model/class/client';
import { FormsModule } from '@angular/forms';
import { ClientService } from '../../services/client.service';
import { APIResponseModel } from '../../model/interface/role';
import { AsyncPipe, DatePipe, JsonPipe, UpperCasePipe } from '@angular/common';
import { Observable } from 'rxjs';
import { AlertComponent } from "../../reusableComponents/alert/alert.component";
import { MyButtonComponent } from "../../reusableComponents/my-button/my-button.component";

@Component({
  selector: 'app-client',
  imports: [FormsModule, UpperCasePipe, DatePipe, JsonPipe, AsyncPipe, AlertComponent, MyButtonComponent],
  templateUrl: './client.component.html',
  styleUrl: './client.component.css'
})
export class ClientComponent implements OnInit {

  ClientObj : Client = new Client();
  ClientList : Client[] = [];
  currentDate : Date = new Date();
  userList$ : Observable<any> = new Observable<any>;
  
  clientService = inject(ClientService);
  
  ngOnInit(): void {
    this.loadClient();
    this.userList$ = this.clientService.getAllUser();
  }

  loadClient(){
    this.clientService.getAllClients().subscribe((res : APIResponseModel) => {
      this.ClientList = res.data;
    })
  }

  onSaveClient(data : string){
    this.clientService.addUpdate(this.ClientObj).subscribe((res:APIResponseModel)=>{
      if(res.result){
        alert('Client Creation Success')
        this.loadClient();
        this.ClientObj = new Client();
      }else{
        alert(res.message)
      }
    })
  }

  onDelete(id: number) {
    const isDelete = confirm("Are you sure to delete this client?");
    if (isDelete) {
      this.clientService.deleteClientById(id).subscribe((res: APIResponseModel) => {
        if (res.result) {
          alert("Client Deletion Success.")
          this.loadClient();
        } else {
          alert(res.message);
        }
      })
    }
  }

  onEdit(data:Client){
   this.ClientObj = data;
  }
   
}
