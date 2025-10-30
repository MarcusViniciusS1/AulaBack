package com.senac.aulafull.application.dto.campanha;

import java.time.LocalDate;

public record CampanhaRequestDto(String nome, String descricao, LocalDate dataInicio, LocalDate dataFim, double orcamento, Long empresaId) {
}
