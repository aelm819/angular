import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
// import { AuthService } from '../../services/auth';
@Component({
    selector: 'app-auth',
    imports: [FormsModule],
    templateUrl: './auth.html',
    styleUrl: './auth.css',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class Auth {
    // private readonly authService = inject(AuthService);
    private readonly router = inject(Router);
    // Controla si mostramos el formulario de Login (true) o Registro (false)
    protected readonly esModoLogin = signal(true);
    protected readonly mensajeError = signal<string | null>(null);
    protected readonly mensajeExito = signal<string | null>(null);
    // Campos del formulario
    protected readonly userFirstname = signal('');
    protected readonly userSurname = signal('');
    protected readonly userLogin = signal('');
    protected readonly userPassword = signal('');
    alternarModo(): void {
        this.esModoLogin.update(v => !v);
        this.mensajeError.set(null);
        this.mensajeExito.set(null);
    }
    enviarFormulario(): void {
        this.mensajeError.set(null);
        if (this.esModoLogin()) {
            // FLUJO DE LOGIN
            // this.authService.login({
            //     userLogin: this.userLogin(),
            //     userPassword: this.userPassword()
            // }).subscribe({
            //     next: () => this.router.navigate(['/dashboard']),
            //     error: () => this.mensajeError.set('Usuario o contraseña incorrectos.')


            // });
        } else {
            // FLUJO DE REGISTRO
            // this.authService.registrar({
            //     userFirstname: this.userFirstname(),
            //     userSurname: this.userSurname(),
            //     userLogin: this.userLogin(),
            //     userPassword: this.userPassword()
            // }).subscribe({
            //     next: () => {
            //         this.mensajeExito.set('Usuario registrado correctamente. Ya puedes iniciar sesión.');
            //         this.esModoLogin.set(true);
            //         this.userPassword.set('');
            //     },
            //     error: () => this.mensajeError.set('No se pudo registrar el usuario (el login puede ya existir).')
            // });
        }
    }
}
