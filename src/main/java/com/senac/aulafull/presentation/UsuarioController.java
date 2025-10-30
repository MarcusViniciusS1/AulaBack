package com.senac.aulafull.presentation;

import com.senac.aulafull.application.dto.usuario.UsuarioRequestDto;
import com.senac.aulafull.application.dto.usuario.UsuarioResponseDto;
import com.senac.aulafull.application.services.UsuarioService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/usuarios")
@Tag(name = "Controlador de usuários", description = "Endpoints para o gerenciamento de usuários")
public class UsuarioController {

    @Autowired
    private UsuarioService usuarioService;

    @GetMapping("/{id}")
    @Operation(summary = "Buscar usuário por ID", description = "Retorna um único usuário baseado no seu ID.")
    public ResponseEntity<UsuarioResponseDto> consultaPorId(@PathVariable Long id) {
        var usuario = usuarioService.consultarPorId(id);
        if (usuario == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(usuario);
    }

    @GetMapping
    @Operation(summary = "Listar todos os usuários", description = "Retorna uma lista com todos os usuários cadastrados.")
    public ResponseEntity<List<UsuarioResponseDto>> consultarTodos() {
        return ResponseEntity.ok(usuarioService.consultarTodosSemFiltro());
    }

    @GetMapping("/grid")
    @Operation(summary = "Listar usuários com paginação e filtro", description = "Retorna uma lista de usuários paginada e opcionalmente filtrada por nome.")
    public ResponseEntity<List<UsuarioResponseDto>> consultarPaginadoFiltrado(
            @Parameter(description = "Quantidade de registros por página.") @RequestParam Long take,
            @Parameter(description = "Número da página (começando em 0).") @RequestParam Long page,
            @Parameter(description = "Termo para filtrar por nome.") @RequestParam(required = false) String filtro
    ) {
        return ResponseEntity.ok(usuarioService.consultarPaginadoFiltrado(take, page, filtro));
    }

    @PostMapping
    @Operation(summary = "Salvar ou Atualizar Usuário", description = "Cria um novo usuário ou atualiza um existente.")
    public ResponseEntity<UsuarioResponseDto> salvarUsuario(@RequestBody UsuarioRequestDto usuario) {
        try {
            var usuarioResponse = usuarioService.salvarUsuario(usuario);
            return ResponseEntity.ok(usuarioResponse);
        } catch (Exception e) {
            // Seria ideal logar o erro 'e' aqui
            return ResponseEntity.badRequest().build();
        }
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Deletar Usuário", description = "Deleta um usuário permanentemente baseado no seu ID.")
    public ResponseEntity<Void> deletarUsuario(@PathVariable Long id) {
        try {
            usuarioService.deletarUsuario(id);
            return ResponseEntity.noContent().build();
        } catch (Exception e) {
            // Seria ideal logar o erro 'e' aqui
            return ResponseEntity.badRequest().build();
        }
    }
}