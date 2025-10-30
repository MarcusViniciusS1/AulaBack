package com.senac.aulafull.application.services;

import com.senac.aulafull.application.dto.empresa.EmpresaRequestDto;
import com.senac.aulafull.application.dto.empresa.EmpresaResponseDto;
import com.senac.aulafull.domain.entities.Empresa;
import com.senac.aulafull.domain.repository.EmpresaRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class EmpresaService {

    @Autowired
    private EmpresaRepository empresaRepository;

    @Transactional
    public EmpresaResponseDto criarEmpresa(EmpresaRequestDto dto) {
        Empresa empresa = new Empresa();
        empresa.setNome(dto.nome());
        empresa.setCnpj(dto.cnpj());
        empresa.setDataCriacao(LocalDateTime.now());
        empresa = empresaRepository.save(empresa);
        return new EmpresaResponseDto(empresa);
    }

    @Transactional
    public EmpresaResponseDto atualizarEmpresa(Long id, EmpresaRequestDto dto) {
        Empresa empresa = empresaRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Empresa não encontrada com o ID: " + id));
        empresa.setNome(dto.nome());
        empresa.setCnpj(dto.cnpj());
        empresa = empresaRepository.save(empresa);
        return new EmpresaResponseDto(empresa);
    }

    @Transactional
    public void deletarEmpresa(Long id) {
        if (!empresaRepository.existsById(id)) {
            throw new EntityNotFoundException("Empresa não encontrada com o ID: " + id);
        }
        empresaRepository.deleteById(id);
    }

    @Transactional(readOnly = true)
    public List<EmpresaResponseDto> listarEmpresas() {
        return empresaRepository.findAll().stream()
                .map(EmpresaResponseDto::new)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public EmpresaResponseDto buscarEmpresaPorId(Long id) {
        Empresa empresa = empresaRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Empresa não encontrada com o ID: " + id));
        return new EmpresaResponseDto(empresa);
    }
}