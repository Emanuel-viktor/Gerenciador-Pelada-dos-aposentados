package com.GerenciadorPelada.services;

import com.GerenciadorPelada.entities.Jogador;
import com.GerenciadorPelada.repositories.JogadorRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class JogadorService {

    private final JogadorRepository repository;

    public JogadorService(JogadorRepository repository) {
        this.repository = repository;
    }

    public List<Jogador> listar() {
        return repository.findAllByOrderByNomeAsc();
    }

    @Transactional
    public Jogador cadastrar(Jogador dados) {
        Jogador jogador = new Jogador();
        copiar(dados, jogador);
        return repository.save(jogador);
    }

    @Transactional
    public Jogador atualizar(Long id, Jogador dados) {
        Jogador jogador = buscar(id);
        copiar(dados, jogador);
        return jogador;
    }

    @Transactional
    public Jogador alternarAtivo(Long id) {
        Jogador jogador = buscar(id);
        jogador.setAtivo(!jogador.isAtivo());
        return jogador;
    }

    private Jogador buscar(Long id) {
        return repository.findById(id).orElseThrow(() ->
                new ResponseStatusException(HttpStatus.NOT_FOUND, "Jogador não encontrado"));
    }

    private void copiar(Jogador origem, Jogador destino) {
        destino.setNome(origem.getNome().trim());
        destino.setTelefone(origem.getTelefone() == null ? null
                : origem.getTelefone().replaceAll("\\D", ""));
        destino.setEstrelas(origem.getEstrelas());
        destino.setFoto(origem.getFoto());
    }
}