package com.senac.aulafull.infra.config;

import com.senac.aulafull.domain.entities.Campanha;
import com.senac.aulafull.domain.entities.Cliente;
import com.senac.aulafull.domain.entities.Empresa;
import com.senac.aulafull.domain.repository.CampanhaRepository;
import com.senac.aulafull.domain.repository.ClienteRepository;
import com.senac.aulafull.domain.repository.EmpresaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.Arrays;

@Component
public class DataSeeder implements CommandLineRunner {

    @Autowired
    private EmpresaRepository empresaRepository;

    @Autowired
    private CampanhaRepository campanhaRepository;

    @Autowired
    private ClienteRepository clienteRepository;

    @Override
    public void run(String... args) throws Exception {
        // Apenas insere os dados se não houver nenhuma empresa cadastrada
        if (empresaRepository.count() == 0) {
            // Criando Empresas
            Empresa empresaA = new Empresa();
            empresaA.setNome("Tech Solutions Ltda.");
            empresaA.setCnpj("11.222.333/0001-44");

            Empresa empresaB = new Empresa();
            empresaB.setNome("Marketing Criativo S.A.");
            empresaB.setCnpj("44.555.666/0001-77");

            empresaRepository.saveAll(Arrays.asList(empresaA, empresaB));

            // Criando Campanhas
            Campanha campanha1 = new Campanha();
            campanha1.setNome("Lançamento Produto X");
            campanha1.setDescricao("Campanha de lançamento do novo produto inovador.");
            campanha1.setDataInicio(LocalDate.of(2025, 1, 15));
            campanha1.setDataFim(LocalDate.of(2025, 3, 15));
            campanha1.setOrcamento(15000.00);
            campanha1.setEmpresa(empresaA);

            Campanha campanha2 = new Campanha();
            campanha2.setNome("Promoção de Fim de Ano");
            campanha2.setDescricao("Descontos imperdíveis para o Natal.");
            campanha2.setDataInicio(LocalDate.of(2025, 12, 1));
            campanha2.setDataFim(LocalDate.of(2025, 12, 24));
            campanha2.setOrcamento(25000.00);
            campanha2.setEmpresa(empresaB);

            campanhaRepository.saveAll(Arrays.asList(campanha1, campanha2));

            // Criando Clientes
            Cliente cliente1 = new Cliente();
            cliente1.setNome("Ana Silva");
            cliente1.setEmail("ana.silva@example.com");
            cliente1.setTelefone("11987654321");
            cliente1.setEmpresa(empresaA);

            Cliente cliente2 = new Cliente();
            cliente2.setNome("Carlos Pereira");
            cliente2.setEmail("carlos.pereira@example.com");
            cliente2.setTelefone("21912345678");
            cliente2.setEmpresa(empresaB);

            Cliente cliente3 = new Cliente();
            cliente3.setNome("Mariana Costa");
            cliente3.setEmail("mariana.costa@example.com");
            cliente3.setTelefone("31998877665");
            cliente3.setEmpresa(empresaA);


            clienteRepository.saveAll(Arrays.asList(cliente1, cliente2, cliente3));
        }
    }
}