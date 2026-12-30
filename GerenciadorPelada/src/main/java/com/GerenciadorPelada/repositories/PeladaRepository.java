package com.GerenciadorPelada.repositories;

import com.GerenciadorPelada.entities.Pelada;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.Optional;

public interface PeladaRepository extends JpaRepository<Pelada, Long> {
    Optional<Pelada> findByData(LocalDate data);
}