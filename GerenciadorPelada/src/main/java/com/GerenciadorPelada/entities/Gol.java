package com.GerenciadorPelada.entities;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;

@Entity
@Table(name = "gol")
@Getter
@Setter
@NoArgsConstructor
public class Gol {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull
    @ManyToOne(optional = false)
    @JoinColumn(name = "partida_id")
    private Partida partida;

    @NotNull
    @ManyToOne(optional = false)
    @JoinColumn(name = "time_id")
    private Time time; // time que ganhou o ponto

    @ManyToOne
    @JoinColumn(name = "autor_id")
    private Jogador autor; // vazio no gol contra

    @ManyToOne
    @JoinColumn(name = "assistente_id")
    private Jogador assistente; // opcional

    @Min(0)
    private Integer minuto;

    @Column(nullable = false)
    private boolean contra;
}