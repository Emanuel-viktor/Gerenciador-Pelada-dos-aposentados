package com.GerenciadorPelada.entities;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import lombok.*;

@Entity
@Table(name = "participacao",
        uniqueConstraints = @UniqueConstraint(columnNames = {"partida_id", "jogador_id"}))
@Getter
@Setter
@NoArgsConstructor
public class Participacao {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull
    @ManyToOne(optional = false)
    @JoinColumn(name = "partida_id")
    private Partida partida;

    @NotNull
    @ManyToOne(optional = false)
    @JoinColumn(name = "jogador_id")
    private Jogador jogador;

    @NotNull
    @ManyToOne(optional = false)
    @JoinColumn(name = "time_id")
    private Time time; // por qual time jogou nesta partida
}