import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { AuthService } from '../../services/auth.service';
import { LoginModel } from '../../models/login.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDividerModule,
    MatIconModule,
    ReactiveFormsModule,
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  loginForm!: FormGroup;
  dadosLogin: LoginModel = { email: '', senha: '' };

  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required]],
      password: ['', [Validators.required, Validators.minLength(4)]],
    });
  }

  login() {
    debugger;
    this.dadosLogin.email = this.loginForm.get('email')!.value;
    this.dadosLogin.senha = this.loginForm.get('password')!.value;

    this.authService.login(this.dadosLogin).subscribe({
      next: (user) => {
        console.log('Sucesso no login!');

        localStorage.setItem('USER_DATA', JSON.stringify(user));
        localStorage.setItem('USER_NAME', user.nome);
        localStorage.setItem('USER_EMAIL', user.email);
        localStorage.setItem('USER_PHONE', user.telefone);
        localStorage.setItem('USER_ID', user.idUsuario.toString());
        localStorage.setItem('USER_PERFIL', user.perfil);
        //pra quando tiver:
        // localStorage.setItem('AUTH_TOKEN', user.token);

        this.router.navigate(['/home']);
      },
      error: (err) => {
        console.error(err);
        alert('Usuário ou senha inválidos.');
      },
    });
  }
}
