import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  styleUrls: ['./login.component.scss'],
  template: `
    <section class="page">
      <div class="form-card card">
        <h2>Login</h2>
        <form #f="ngForm" (ngSubmit)="onSubmit()">
          <div class="form-row">
            <label>
              <span class="muted">Email</span>
              <input class="field" type="email" [(ngModel)]="email" name="email" required #emailRef="ngModel" />
              <div *ngIf="emailRef.invalid && emailRef.touched" class="error">Please enter a valid email.</div>
            </label>
          </div>
          <div class="form-row">
            <label>
              <span class="muted">Password</span>
              <input class="field" type="password" [(ngModel)]="password" name="password" required minlength="6" #pwRef="ngModel" />
              <div *ngIf="pwRef.invalid && pwRef.touched" class="error">Password must be at least 6 characters.</div>
            </label>
          </div>
          <div class="row spaced">
            <button class="btn-primary" type="submit">Login</button>
          </div>
        </form>
      </div>
    </section>
  `
})
export class LoginComponent {
  email = '';
  password = '';

  onSubmit() {
    alert('Login is a demo only — no backend implemented.');
  }
}
