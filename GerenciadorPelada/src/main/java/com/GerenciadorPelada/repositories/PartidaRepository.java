package com.GerenciadorPelada.repositories;

import com.GerenciadorPelada.entities.Partida;
import com.GerenciadorPelada.entities.Pelada;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface PartidaRepository extends JpaRepository<Partida, Long> {
    List<Partida> findByPeladaOrderByIdAsc(Pelada pelada);
}