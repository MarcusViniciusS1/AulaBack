package com.senac.aulafull.application.dto.campanha;

import com.senac.aulafull.domain.entities.Campanha;
import java.time.LocalDate;

public record CampanhaResponseDto(Long id, String nome, String descricao, LocalDate dataInicio, LocalDate dataFim, double orcamento, Long empresaId) {
    public CampanhaResponseDto(Campanha campanha) {
        this(campanha.getId(), campanha.getNome(), campanha.getDescricao(), campanha.getDataInicio(), campanha.getDataFim(), campanha.getOrcamento(), campanha.getEmpresa().getId());
    }
}