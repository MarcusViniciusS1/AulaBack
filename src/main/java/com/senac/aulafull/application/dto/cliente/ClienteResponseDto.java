package com.senac.aulafull.application.dto.cliente;

import com.senac.aulafull.domain.entities.Cliente;

public record ClienteResponseDto(Long id, String nome, String email, String telefone, Long empresaId) {
    public ClienteResponseDto(Cliente cliente) {
        this(cliente.getId(), cliente.getNome(), cliente.getEmail(), cliente.getTelefone(), cliente.getEmpresa().getId());
    }
}