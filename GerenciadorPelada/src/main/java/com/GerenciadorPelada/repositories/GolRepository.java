package com.GerenciadorPelada.repositories;

import com.GerenciadorPelada.entities.Gol;
import com.GerenciadorPelada.entities.Partida;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface GolRepository extends JpaRepository<Gol, Long> {
    List<Gol> findByPartidaOrderByIdAsc(Partida partida);
}