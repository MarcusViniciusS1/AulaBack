package com.senac.aulafull.application.dto.cliente;

public record ClienteRequestDto(String nome, String email, String telefone, Long empresaId) {
}