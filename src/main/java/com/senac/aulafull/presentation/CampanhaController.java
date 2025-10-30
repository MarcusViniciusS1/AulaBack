package com.senac.aulafull.presentation;

import com.senac.aulafull.application.dto.campanha.CampanhaRequestDto;
import com.senac.aulafull.application.dto.campanha.CampanhaResponseDto;
import com.senac.aulafull.application.services.CampanhaService;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/campanhas")
@Tag(name = "Campanhas", description = "Endpoints para gerenciamento de campanhas de marketing")
public class CampanhaController {

    @Autowired
    private CampanhaService campanhaService;

    @PostMapping
    public ResponseEntity<CampanhaResponseDto> criarCampanha(@RequestBody CampanhaRequestDto dto) {
        return ResponseEntity.ok(campanhaService.criarCampanha(dto));
    }

    @GetMapping
    public ResponseEntity<List<CampanhaResponseDto>> listarCampanhas() {
        return ResponseEntity.ok(campanhaService.listarCampanhas());
    }
}
