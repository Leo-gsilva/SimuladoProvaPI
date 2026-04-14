import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
// NOME ORIGINAL: ClientesService | MUDAR: FuncionariosService
import { FuncionariosService } from '../../core/services/funcionarios.service'; 
// NOME ORIGINAL: Cliente | MUDAR: Funcionario
import { Funcionario } from '../../core/types/types'; 

@Component({
  selector: 'app-consultar',
  standalone: true,
  templateUrl: './consultar.component.html',
  styleUrls: ['./consultar.component.css'],
  imports: [CommonModule, FormsModule],
})
export class ConsultarComponent {
  // MUDAR: de 'number | null' para 'string'. 
  // Assim você pode buscar IDs que tenham letras (ex: A001).
  idBusca: string = ''; 
  
  // NOME ORIGINAL: clienteEncontrado | MUDAR: funcionarioEncontrado
  funcionarioEncontrado: Funcionario | null = null; 
  erroBusca: string = ''; 

  constructor(
    // NOME ORIGINAL: clientesService | MUDAR: funcionariosService
    private service: FuncionariosService 
  ) { }

  // NOME ORIGINAL: buscarCliente | MUDAR: buscarFuncionario
  buscarFuncionario(): void {
    this.erroBusca = '';
    this.funcionarioEncontrado = null;

    if (this.idBusca !== '') {
      // MUDAR: Verifique se no seu service o buscarPorId aceita string
      this.service.buscarPorId(this.idBusca).subscribe({
        next: (res) => {
          if (res) {
            this.funcionarioEncontrado = res;
          } else {
            this.erroBusca = 'Funcionário não encontrado.';
          }
        },
        error: () => {
          this.erroBusca = 'Erro ao buscar funcionário. Verifique a conexão com o banco.';
        }
      });
    }
  }
}