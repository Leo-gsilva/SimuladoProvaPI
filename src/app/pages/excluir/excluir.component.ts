import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router'; 
// NOME ORIGINAL: ClientesService | MUDAR: FuncionariosService
import { FuncionariosService } from '../../core/services/funcionarios.service'; 

@Component({
  selector: 'app-excluir',
  standalone: true,
  templateUrl: './excluir.component.html',
  styleUrls: ['./excluir.component.css'],
  imports: [CommonModule, FormsModule, RouterModule],
})
export class ExcluirComponent {
  // ORIGINAL: idExcluir: number | null = null;
  // MUDAR: Deixe como string para bater com o novo padrão de matrícula
  idExcluir: string = ''; 
  mensagemSucesso: string = '';
  erroMensagem: string = '';

  constructor(
    private service: FuncionariosService, 
    private router: Router   
  ) { }

  excluirFuncionario(): void {
    this.mensagemSucesso = '';
    this.erroMensagem = '';

    // MUDAR: Verifique se não está vazio
    if (this.idExcluir !== '') {
      this.service.excluir(this.idExcluir).subscribe({
        next: () => {
          this.router.navigate(['/listagem']); 
        },
        error: () => {
          this.erroMensagem = `Erro ao excluir o funcionário. Verifique se o ID/Matrícula está correto.`;
        }
      });
    }
  }
}
