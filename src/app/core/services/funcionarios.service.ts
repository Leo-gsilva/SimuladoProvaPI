import { Injectable } from '@angular/core';
import { Funcionario } from '../types/types'; // MUDAR: Original era 'Cliente'
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class FuncionariosService { // MUDAR: Original era 'ClientesService'
  
  // MUDAR: Final da URL. Original era /clientes
  private readonly API = 'http://localhost:3000/funcionarios'; 

  constructor(private http: HttpClient) {}

  listar(): Observable<Funcionario[]> { // MUDAR: Original era 'Cliente[]'
    return this.http.get<Funcionario[]>(this.API);
  }

  incluir(obj: Funcionario): Observable<Funcionario> {
    return this.http.post<Funcionario>(this.API, obj);
  }

  excluir(id: string): Observable<any> { 
  return this.http.delete(`${this.API}/${id}`);
}

 buscarPorId(id: string): Observable<Funcionario | undefined> { // MUDAR: id deve ser string
  return this.http.get<Funcionario>(`${this.API}/${id}`);
}

  editar(obj: Funcionario): Observable<Funcionario> {
    return this.http.put<Funcionario>(`${this.API}/${obj.id}`, obj);
  }
}
