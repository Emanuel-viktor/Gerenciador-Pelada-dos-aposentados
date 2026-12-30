package com.GerenciadorPelada.repositories;

import com.GerenciadorPelada.entities.Sorteio;
import com.GerenciadorPelada.entities.Time;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TimeRepository extends JpaRepository<Time, Long> {
    List<Time> findBySorteioOrderByNumeroAsc(Sorteio sorteio);
}