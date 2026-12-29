package com.GerenciadorPelada.entities;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;

import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "time_pelada",
        uniqueConstraints = @UniqueConstraint(columnNames = {"sorteio_id", "numero"}))
@Getter
@Setter
@NoArgsConstructor
public class Time {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull
    @Min(1)
    @Max(4)
    @Column(nullable = false)
    private Integer numero; // Time 1, 2, 3 ou 4

    @NotNull
    @ManyToOne(optional = false)
    @JoinColumn(name = "sorteio_id")
    private Sorteio sorteio;

    @Size(max = 5)
    @ManyToMany
    @JoinTable(name = "time_jogador",
            joinColumns = @JoinColumn(name = "time_id"),
            inverseJoinColumns = @JoinColumn(name = "jogador_id"))
    private Set<Jogador> jogadores = new HashSet<>();
}