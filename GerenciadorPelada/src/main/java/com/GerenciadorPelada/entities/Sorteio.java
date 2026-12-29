package com.GerenciadorPelada.entities;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "sorteio")
@Getter
@Setter
@NoArgsConstructor
public class Sorteio {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull
    @ManyToOne(optional = false)
    @JoinColumn(name = "pelada_id")
    private Pelada pelada;

    @ManyToOne
    @JoinColumn(name = "organizador_id")
    private Organizador organizador; // fica vazio enquanto não há login

    @NotBlank
    @Column(nullable = false, length = 60)
    private String nomeResponsavel;

    @NotNull
    @Column(nullable = false)
    private LocalDateTime dataHora;
}