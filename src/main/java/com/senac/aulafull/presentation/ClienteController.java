package com.senac.aulafull.presentation;

import com.senac.aulafull.application.dto.cliente.ClienteRequestDto;
import com.senac.aulafull.application.dto.cliente.ClienteResponseDto;
import com.senac.aulafull.application.services.ClienteService;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/clientes")
@Tag(name = "Clientes", description = "Endpoints para gerenciamento de clientes")
public class ClienteController {

    @Autowired
    private ClienteService clienteService;

    @PostMapping
    public ResponseEntity<ClienteResponseDto> criarCliente(@RequestBody ClienteRequestDto dto) {
        return ResponseEntity.ok(clienteService.criarCliente(dto));
    }

    @GetMapping
    public ResponseEntity<List<ClienteResponseDto>> listarClientes() {
        return ResponseEntity.ok(clienteService.listarClientes());
    }
}