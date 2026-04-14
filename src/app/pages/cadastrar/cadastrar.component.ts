import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Funcionario } from '../../core/types/types'; // Original: Cliente
import { FuncionariosService } from '../../core/services/funcionarios.service'; // Original: ClientesService
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-cadastrar',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './cadastrar.component.html',
  styleUrl: './cadastrar.component.css'
})
export class CadastrarComponent {
  titulo = 'Cadastro de Funcionários';
  
  // MUDAR: Inicialize assim para garantir que os campos existam
  funcionario: Funcionario = {
    id: '',
    matricula: '',
    nome: '',
    cargo: '',
    email: '',
    telefone: '',
    salario: 0
  };

  constructor(
    private service: FuncionariosService,
    private router: Router
  ) { }

  submeter() {
    // IMPORTANTE: Sincroniza o ID com a Matrícula
    this.funcionario.matricula = this.funcionario.id; 

    // LOG PARA TESTE: Aperte F12 no navegador e veja se os dados aparecem no console
    console.log('Dados sendo enviados:', this.funcionario);

    this.service.incluir(this.funcionario).subscribe({
      next: () => {
        this.router.navigate(['/listagem']);
      },
      error: (err) => {
        console.error('Erro ao cadastrar:', err);
        alert('Erro! Verifique se esse ID já existe no banco.');
      }
    });
  }
}