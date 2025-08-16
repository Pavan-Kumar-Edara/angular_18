import { HttpClient } from '@angular/common/http';
import { Component,inject,Inject,OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { APIResponseModel, IRole } from '../../model/interface/role';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-roles',
  imports: [FormsModule,CommonModule],
  templateUrl: './roles.component.html',
  styleUrl: './roles.component.css'
})

export class RolesComponent implements OnInit {

  roleList : IRole[] = [];
  // constructor(private http : HttpClient){

  // }

  http = inject(HttpClient);

  ngOnInit(): void {
   this.getAllRoles();
  }
  
  getAllRoles(){
    this.http.get<APIResponseModel>("https://freeapi.miniprojectideas.com/api/ClientStrive/GetAllRoles")
    .subscribe((res : APIResponseModel) => {
       this.roleList = res.data;
    });
  }
  
}
 //string,number,boolean,date,object,array,null,undefined

//  firstName : string = "Angular";
//  angularVersion = "Angular 18";
//  version : number = 18;
//  isActive : boolean = false;
//  currentDate : Date = new Date();
//  inputType : string = "radio"
//  selectedState : string = '';

//  showWelcomeAlert(){
//   alert("Angular 18");
//  }

//   showMessage(message : string){
//   alert(message);
//  }
//}
