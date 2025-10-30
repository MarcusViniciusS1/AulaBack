package com.senac.aulafull.presentation;

import com.senac.aulafull.application.dto.empresa.EmpresaRequestDto;
import com.senac.aulafull.application.dto.empresa.EmpresaResponseDto;
import com.senac.aulafull.application.services.EmpresaService;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/empresas")
@Tag(name = "Empresas", description = "Endpoints para gerenciamento de empresas")
public class EmpresaController {

    @Autowired
    private EmpresaService empresaService;

    @PostMapping
    public ResponseEntity<EmpresaResponseDto> criarEmpresa(@RequestBody EmpresaRequestDto dto) {
        return ResponseEntity.ok(empresaService.criarEmpresa(dto));
    }

    @GetMapping
    public ResponseEntity<List<EmpresaResponseDto>> listarEmpresas() {
        return ResponseEntity.ok(empresaService.listarEmpresas());
    }

    @GetMapping("/{id}")
    public ResponseEntity<EmpresaResponseDto> buscarEmpresaPorId(@PathVariable Long id) {
        return ResponseEntity.ok(empresaService.buscarEmpresaPorId(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<EmpresaResponseDto> atualizarEmpresa(@PathVariable Long id, @RequestBody EmpresaRequestDto dto) {
        return ResponseEntity.ok(empresaService.atualizarEmpresa(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletarEmpresa(@PathVariable Long id) {
        empresaService.deletarEmpresa(id);
        return ResponseEntity.noContent().build();
    }
}