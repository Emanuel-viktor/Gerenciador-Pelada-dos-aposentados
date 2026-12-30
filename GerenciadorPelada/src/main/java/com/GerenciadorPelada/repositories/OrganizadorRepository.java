package com.GerenciadorPelada.repositories;

import com.GerenciadorPelada.entities.Organizador;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface OrganizadorRepository extends JpaRepository<Organizador, Long> {
    Optional<Organizador> findByTelefone(String telefone);
}