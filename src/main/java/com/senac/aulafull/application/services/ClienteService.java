package com.senac.aulafull.application.services;

import com.senac.aulafull.application.dto.cliente.ClienteRequestDto;
import com.senac.aulafull.application.dto.cliente.ClienteResponseDto;
import com.senac.aulafull.domain.entities.Cliente;
import com.senac.aulafull.domain.entities.Empresa;
import com.senac.aulafull.domain.repository.ClienteRepository;
import com.senac.aulafull.domain.repository.EmpresaRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ClienteService {

    @Autowired
    private ClienteRepository clienteRepository;

    @Autowired
    private EmpresaRepository empresaRepository;

    @Transactional
    public ClienteResponseDto criarCliente(ClienteRequestDto dto) {
        Empresa empresa = empresaRepository.findById(dto.empresaId())
                .orElseThrow(() -> new EntityNotFoundException("Empresa não encontrada"));

        Cliente cliente = new Cliente();
        cliente.setNome(dto.nome());
        cliente.setEmail(dto.email());
        cliente.setTelefone(dto.telefone());
        cliente.setEmpresa(empresa);

        cliente = clienteRepository.save(cliente);
        return new ClienteResponseDto(cliente);
    }

    @Transactional(readOnly = true)
    public List<ClienteResponseDto> listarClientes() {
        return clienteRepository.findAll().stream()
                .map(ClienteResponseDto::new)
                .collect(Collectors.toList());
    }
}