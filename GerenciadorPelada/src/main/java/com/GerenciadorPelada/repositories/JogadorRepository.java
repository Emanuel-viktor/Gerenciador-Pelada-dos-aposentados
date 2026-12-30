package com.GerenciadorPelada.repositories;

import com.GerenciadorPelada.entities.Jogador;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface JogadorRepository extends JpaRepository<Jogador, Long> {
    List<Jogador> findAllByOrderByNomeAsc();
}