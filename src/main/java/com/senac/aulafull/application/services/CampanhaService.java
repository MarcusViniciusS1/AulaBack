package com.senac.aulafull.application.services;

import com.senac.aulafull.application.dto.campanha.CampanhaRequestDto;
import com.senac.aulafull.application.dto.campanha.CampanhaResponseDto;
import com.senac.aulafull.domain.entities.Campanha;
import com.senac.aulafull.domain.entities.Empresa;
import com.senac.aulafull.domain.repository.CampanhaRepository;
import com.senac.aulafull.domain.repository.EmpresaRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class CampanhaService {

    @Autowired
    private CampanhaRepository campanhaRepository;

    @Autowired
    private EmpresaRepository empresaRepository;

    @Transactional
    public CampanhaResponseDto criarCampanha(CampanhaRequestDto dto) {
        Empresa empresa = empresaRepository.findById(dto.empresaId())
                .orElseThrow(() -> new EntityNotFoundException("Empresa não encontrada"));

        Campanha campanha = new Campanha();
        campanha.setNome(dto.nome());
        campanha.setDescricao(dto.descricao());
        campanha.setDataInicio(dto.dataInicio());
        campanha.setDataFim(dto.dataFim());
        campanha.setOrcamento(dto.orcamento());
        campanha.setEmpresa(empresa);

        campanha = campanhaRepository.save(campanha);
        return new CampanhaResponseDto(campanha);
    }

    @Transactional(readOnly = true)
    public List<CampanhaResponseDto> listarCampanhas() {
        return campanhaRepository.findAll().stream()
                .map(CampanhaResponseDto::new)
                .collect(Collectors.toList());
    }


}