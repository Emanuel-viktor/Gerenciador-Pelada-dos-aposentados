package com.GerenciadorPelada.repositories;

import com.GerenciadorPelada.entities.Sorteio;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface SorteioRepository extends JpaRepository<Sorteio, Long> {
    List<Sorteio> findAllByOrderByDataHoraDesc();
}