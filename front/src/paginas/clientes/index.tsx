import React, { useEffect, useState } from 'react';
import { buscarTodosClientes, type Cliente } from '../../services/clienteService';

function Clientes() {
  const [clientes, setClientes] = useState<Cliente[]>([]);

  useEffect(() => {
    const carregarClientes = async () => {
        const res = await buscarTodosClientes();
        setClientes(res);
    };

    carregarClientes();
  }, []);

  return (
    <div className="container mt-4">
      <h2>Gerenciamento de Clientes</h2>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Email</th>
            <th>Telefone</th>
          </tr>
        </thead>
        <tbody>
          {clientes.map((cliente) => (
            <tr key={cliente.id}>
              <td>{cliente.id}</td>
              <td>{cliente.nome}</td>
              <td>{cliente.email}</td>
              <td>{cliente.telefone}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Clientes;