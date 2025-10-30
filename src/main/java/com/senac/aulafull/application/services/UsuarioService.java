package com.senac.aulafull.application.services;

import com.senac.aulafull.application.dto.login.LoginResquestDto;
import com.senac.aulafull.application.dto.usuario.UsuarioRequestDto;
import com.senac.aulafull.application.dto.usuario.UsuarioResponseDto;
import com.senac.aulafull.domain.entities.Empresa;
import com.senac.aulafull.domain.entities.Usuario;
import com.senac.aulafull.domain.repository.EmpresaRepository;
import com.senac.aulafull.domain.repository.UsuarioRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class UsuarioService {

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private EmpresaRepository empresaRepository;

    public boolean validarSenha(LoginResquestDto login) {
        return usuarioRepository.existsUsuarioByEmailContainingAndSenha(login.email(), login.senha());
    }

    public UsuarioResponseDto consultarPorId(Long id) {
        return usuarioRepository.findById(id)
                .map(UsuarioResponseDto::new)
                .orElse(null);
    }

    public List<UsuarioResponseDto> consultarTodosSemFiltro() {
        return usuarioRepository.findAll()
                .stream()
                .map(UsuarioResponseDto::new)
                .collect(Collectors.toList());
    }

    @Transactional
    public UsuarioResponseDto salvarUsuario(UsuarioRequestDto usuarioRequest) {
        Usuario usuario;

        // Passo 1: Verifica se é uma EDIÇÃO (se o ID foi fornecido)
        if (usuarioRequest.id() != null) {
            usuario = usuarioRepository.findById(usuarioRequest.id())
                    .orElseThrow(() -> new EntityNotFoundException("Usuário não encontrado com o ID: " + usuarioRequest.id()));

            // Atualiza os campos do usuário existente
            usuario.setNome(usuarioRequest.nome());
            usuario.setEmail(usuarioRequest.email());
            usuario.setCPF(usuarioRequest.CPF());
            usuario.setRole(usuarioRequest.role());
            usuario.setPerfil(usuarioRequest.role()); // Atualiza o perfil

            // Atualiza a senha apenas se uma nova for fornecida
            if (usuarioRequest.senha() != null && !usuarioRequest.senha().isEmpty()) {
                usuario.setSenha(usuarioRequest.senha());
            }

        } else { // Passo 2: Se não tem ID, é CRIAÇÃO de um novo usuário
            // Verifica se o CPF já existe para evitar duplicados
            usuarioRepository.findByCPF(usuarioRequest.CPF()).ifPresent(u -> {
                throw new IllegalArgumentException("CPF já cadastrado.");
            });

            usuario = new Usuario(usuarioRequest);
            usuario.setDataCadastro(LocalDateTime.now());
            usuario.setPerfil(usuarioRequest.role());
        }

        // Passo 3: Associa a empresa (tanto para criação quanto para edição)
        Empresa empresa = empresaRepository.findById(usuarioRequest.empresaId())
                .orElseThrow(() -> new EntityNotFoundException("Empresa não encontrada com o ID: " + usuarioRequest.empresaId()));
        usuario.setEmpresa(empresa);

        // Passo 4: Salva o usuário (seja novo ou atualizado)
        Usuario usuarioSalvo = usuarioRepository.save(usuario);
        return new UsuarioResponseDto(usuarioSalvo);
    }

    @Transactional
    public void deletarUsuario(Long id) {
        if (!usuarioRepository.existsById(id)) {
            throw new EntityNotFoundException("Usuário não encontrado com o ID: " + id);
        }
        usuarioRepository.deleteById(id);
    }

    public List<UsuarioResponseDto> consultarPaginadoFiltrado(Long take, Long page, String filtro) {
        return usuarioRepository.findAll()
                .stream()
                .sorted(Comparator.comparing(Usuario::getId).reversed())
                .filter(p -> p.getDataCadastro().isAfter(LocalDateTime.now().plusDays(-7)))
                .filter(a -> filtro != null && a.getNome() != null && a.getNome().contains(filtro))
                .skip(page * take)
                .limit(take)
                .map(UsuarioResponseDto::new)
                .collect(Collectors.toList());
    }
}