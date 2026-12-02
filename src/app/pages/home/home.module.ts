import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { HomePage } from './home.page';
import { LivroCardComponent } from '../../components/livro-card/livro-card.component';

@NgModule({
  imports: [CommonModule, IonicModule, RouterModule.forChild([
    { path: '', component: HomePage }
  ])],
  declarations: [HomePage, LivroCardComponent]
})
export class HomePageModule {}
