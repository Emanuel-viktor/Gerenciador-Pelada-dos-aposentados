package com.GerenciadorPelada.repositories;

import com.GerenciadorPelada.entities.Participacao;
import com.GerenciadorPelada.entities.Partida;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ParticipacaoRepository extends JpaRepository<Participacao, Long> {
    List<Participacao> findByPartida(Partida partida);
}