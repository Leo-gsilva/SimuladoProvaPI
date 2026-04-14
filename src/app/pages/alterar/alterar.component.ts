import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
// ORIGINAL: ClientesService | MUDAR: FuncionariosService (Nome do serviço da prova)
import { FuncionariosService } from '../../core/services/funcionarios.service';
import { CommonModule } from '@angular/common';
// ORIGINAL: Cliente | MUDAR: Funcionario (Nome da interface da prova)
import { Funcionario } from '../../core/types/types';

@Component({
  selector: 'app-alterar',
  standalone: true,
  templateUrl: './alterar.component.html',
  styleUrls: ['./alterar.component.css'],
  imports: [CommonModule, ReactiveFormsModule],
})
export class AlterarComponent implements OnInit {
  form!: FormGroup;
  idFuncionario!: string; // MUDAR: Original era idCliente

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    private service: FuncionariosService
  ) { }

  ngOnInit(): void {
    // Pegamos o ID da URL. O '!' garante que o valor não é nulo.
    this.idFuncionario = this.route.snapshot.paramMap.get('id')!;

    // CONFIGURAÇÃO DO FORMULÁRIO
    this.form = this.fb.group({
      id: [{ value: '', disabled: true }], // ID travado (Somente Leitura)
      nome: [''],
      cargo: [''],
      email: [''],
      telefone: [''],
      salario: ['']
    });

    // Busca os dados atuais para preencher as caixinhas
    this.service.buscarPorId(Number(this.idFuncionario) || this.idFuncionario as any).subscribe(dados => {
      if (dados) {
        this.form.patchValue(dados);
      }
    });
  }

  onSubmit() {
    if (this.form.valid) {
      // getRawValue() é importante para pegar o 'id' mesmo ele estando desativado
      const funcionarioAtualizado: Funcionario = {
        ...this.form.getRawValue(),
        id: this.idFuncionario // Garante que o ID enviado é o que estava na URL
      };

      this.service.editar(funcionarioAtualizado).subscribe(() => {
        // Redireciona para a listagem após salvar
        this.router.navigate(['/listagem']);
      });
    }
  }
}