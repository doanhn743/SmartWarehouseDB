import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonContent, LoadingController } from '@ionic/angular/standalone';
import { SignService } from '../../../db/sign.service';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-sign',
  templateUrl: './sign.page.html',
  styleUrls: ['./sign.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent
  ]
})
export class SignPage {

  isLogin = true;

  email = '';
  password = '';
  confirmPassword = '';

  constructor(
    private signServie: SignService,
    private router: Router,
    private loadingController: LoadingController
  ) { }

  switchForm(value: boolean) {
    this.isLogin = value;
  }

  public async login() {

    const loading = await this.loadingController.create({
      message: 'Signing in...'
    });

    await loading.present();

    try {

      console.log('LogiNG'); // Debug
      const response = await firstValueFrom(
        this.signServie.login(this.email, this.password)
      );

      console.log('Login response:', response); // Debug
      const user = response.data.user;

      await loading.dismiss();

      if (!user) {
        alert('Username hoặc Password không đúng');
        return;
      }

      this.signServie.setUser(user);
      this.signServie.setToken(response.data.token);
      this.router.navigate(['/home', 'dashboard']);

    } catch (e) {

      await loading.dismiss();
      alert('Không thể kết nối server.');
    }

  }

  async register() {
  }

}