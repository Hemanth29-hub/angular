import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProductService } from 'src/app/services/product.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  formgroup!: FormGroup;
  constructor(private service:ProductService,private fb:FormBuilder){
    this.formgroup=this.fb.group({
      productid:['',Validators.required],
      productname:['',Validators.required,Validators.minLength(3),Validators.maxLength(20)],
      productaddress:['',Validators.required,Validators.minLength(1),Validators.maxLength(50)],
      productprice:['',Validators.required,Validators.minLength(2)],
      producturating:['',Validators.required,Validators.min(1)]

    })

  }
  onsumbit(){
    if(this.formgroup.valid){
      this.service.addproduct(this.formgroup.value).subscribe(()=>{

      }
    )
    }
    else{
      alert("invalid form");
    }}
        
      


  }

