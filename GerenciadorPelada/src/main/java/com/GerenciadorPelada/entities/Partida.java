package com.GerenciadorPelada.entities;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "partida")
@Getter
@Setter
@NoArgsConstructor
public class Partida {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull
    @ManyToOne(optional = false)
    @JoinColumn(name = "pelada_id")
    private Pelada pelada;

    @NotNull
    @ManyToOne(optional = false)
    @JoinColumn(name = "time_a_id")
    private Time timeA;

    @NotNull
    @ManyToOne(optional = false)
    @JoinColumn(name = "time_b_id")
    private Time timeB;

    @ManyToOne
    @JoinColumn(name = "vencedor_id")
    private Time vencedor; // vazio no empate

    private LocalDateTime inicio;

    private Integer duracaoSegundos;

    @Min(0)
    @Max(2)
    @Column(nullable = false)
    private int placarA;

    @Min(0)
    @Max(2)
    @Column(nullable = false)
    private int placarB;

    @Column(nullable = false)
    private boolean encerrada;
}