import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  styleUrls: ['./register.component.scss'],
  template: `
    <section class="page">
      <div class="form-card card">
        <h2>Create account</h2>
        <form #r="ngForm" (ngSubmit)="onSubmit()">
          <div class="form-row">
            <label>
              <span class="muted">Name</span>
              <input class="field" [(ngModel)]="name" name="name" required #nameRef="ngModel" />
              <div *ngIf="nameRef.invalid && nameRef.touched" class="error">Enter your name.</div>
            </label>
          </div>
          <div class="form-row">
            <label>
              <span class="muted">Email</span>
              <input class="field" type="email" [(ngModel)]="email" name="email" required #emailRef="ngModel" />
              <div *ngIf="emailRef.invalid && emailRef.touched" class="error">Enter a valid email.</div>
            </label>
          </div>
          <div class="form-row">
            <label>
              <span class="muted">Password</span>
              <input class="field" type="password" [(ngModel)]="password" name="password" required minlength="6" #pwRef="ngModel" />
              <div *ngIf="pwRef.invalid && pwRef.touched" class="error">At least 6 characters.</div>
            </label>
          </div>
          <div class="row spaced">
            <button class="btn-primary" type="submit">Register</button>
          </div>
        </form>
      </div>
    </section>
  `
})
export class RegisterComponent {
  name = '';
  email = '';
  password = '';

  onSubmit() {
    alert('Register is a demo only — no backend implemented.');
  }
}
