package com.senac.aulafull.domain.repository;

import com.senac.aulafull.domain.entities.Empresa;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional; // Importe a classe Optional

@Repository
public interface EmpresaRepository extends JpaRepository<Empresa, Long> {

    // Adicione esta linha
    Optional<Empresa> findByNome(String nome);
}