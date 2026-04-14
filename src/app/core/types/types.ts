export interface Funcionario {
  id: string;        // MUDAR: DEVE ser string para aceitar letras e sincronizar
  matricula: string; // MUDAR: DEVE ser string também
  nome: string;
  cargo: string;
  telefone: string;
  email: string;
  salario: number;   // Salário pode continuar sendo number
}