package com.GerenciadorPelada.services;

import com.GerenciadorPelada.entities.Pelada;
import com.GerenciadorPelada.repositories.PeladaRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;

@Service
public class PeladaService {

    private final PeladaRepository repository;

    public PeladaService(PeladaRepository repository) {
        this.repository = repository;
    }

    @Transactional
    public Pelada buscarOuCriarHoje() {
        LocalDate hoje = LocalDate.now();
        return repository.findByData(hoje).orElseGet(() -> {
            Pelada pelada = new Pelada();
            pelada.setData(hoje);
            return repository.save(pelada);
        });
    }
}