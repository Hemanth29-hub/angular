import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { WelcomeComponent } from './navigatingcomponents/welcome/welcome.component';
import { ProductsComponent } from './navigatingcomponents/products/products.component';
import { PagenotpoundComponent } from './navigatingcomponents/pagenotpound/pagenotpound.component';
import { ProductdetailsComponent } from './navigatingcomponents/productdetails/productdetails.component';

const routes: Routes = [
  {
    path: '',component:WelcomeComponent
  },
  {
    path: 'products',component:ProductsComponent
  },
  {
    path: '**',component:PagenotpoundComponent
  },
  {
    path:'productdetails/:productid',component:ProductdetailsComponent
  }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
