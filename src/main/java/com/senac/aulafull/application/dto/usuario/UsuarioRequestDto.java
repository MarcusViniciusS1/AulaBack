package com.senac.aulafull.application.dto.usuario;

// Adicionado Long empresaId para receber o ID da empresa no corpo da requisição
public record UsuarioRequestDto(
        Long id,
        String nome,
        String CPF,
        String email,
        String senha,
        String role,
        Long empresaId
) {}