import { Component, OnInit } from '@angular/core';
import { Funcionario } from '../../core/types/types'; // ORIGINAL: Cliente
import { FuncionariosService } from '../../core/services/funcionarios.service'; // ORIGINAL: ClientesService
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-listagem',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './listagem.component.html',
  styleUrl: './listagem.component.css'
})
export class ListagemComponent implements OnInit {
  listaFuncionarios: Funcionario[] = []; // ORIGINAL: listaClientes

  constructor(private service: FuncionariosService) {} // ORIGINAL: ClientesService

  ngOnInit(): void {
    this.carregarDados();
  }

  carregarDados() {
    this.service.listar().subscribe((dados) => {
      this.listaFuncionarios = dados; // MUDAR: nome da variável
    }); 
  }

 excluir(id: string) { // MUDAR: Garanta que aqui é string
  if (id) {
    this.service.excluir(id).subscribe(() => {
      // O filtro também precisa comparar string com string
      this.listaFuncionarios = this.listaFuncionarios.filter(f => f.id !== id);
    });
  }
}
}
