package com.senac.aulafull.application.dto.empresa;

import com.senac.aulafull.domain.entities.Empresa;

public record EmpresaResponseDto(Long id, String nome, String cnpj) {
    public EmpresaResponseDto(Empresa empresa) {
        this(empresa.getId(), empresa.getNome(), empresa.getCnpj());
    }
}