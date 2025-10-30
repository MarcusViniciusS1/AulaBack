package com.senac.aulafull;

import com.senac.aulafull.domain.entities.Empresa;
import com.senac.aulafull.domain.entities.Usuario;
import com.senac.aulafull.domain.repository.EmpresaRepository;
import com.senac.aulafull.domain.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@SpringBootApplication
public class AulafullApplication implements CommandLineRunner {

	@Autowired
	private UsuarioRepository usuarioRepository;

	@Autowired
	private EmpresaRepository empresaRepository;

	public static void main(String[] args) {
		SpringApplication.run(AulafullApplication.class, args);
	}

	@Override
	@Transactional
	public void run(String... args) throws Exception {
		// Busca ou cria a empresa padrão
		Empresa empresaPadrao = empresaRepository.findByNome("Empresa Padrão")
				.orElseGet(() -> {
					Empresa novaEmpresa = new Empresa();
					novaEmpresa.setNome("Empresa Padrão");
					novaEmpresa.setCnpj("00.000.000/0001-00");
					novaEmpresa.setDataCriacao(LocalDateTime.now());
					return empresaRepository.save(novaEmpresa);
				});

		// Busca ou cria o usuário administrador
		if (!usuarioRepository.existsByRole("ROLE_ADMIN")) {
			Usuario admin = new Usuario();
			admin.setNome("Administrador Padrão");
			admin.setEmail("adm@adm.com");
			admin.setSenha("123456789");
			admin.setCPF("00000000000");
			admin.setRole("ROLE_ADMIN");
			admin.setPerfil("ADMIN"); // Define um valor padrão para o perfil
			admin.setDataCadastro(LocalDateTime.now());
			admin.setEmpresa(empresaPadrao);

			usuarioRepository.save(admin);

			System.out.println("======================================================");
			System.out.println("Nenhum administrador encontrado. Criando usuário padrão:");
			System.out.println("Login: adm@adm.com");
			System.out.println("Senha: 123456789");
			System.out.println("Associado à 'Empresa Padrão'");
			System.out.println("======================================================");
		}
	}
}