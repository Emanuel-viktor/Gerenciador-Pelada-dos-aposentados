package com.GerenciadorPelada.entities;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;

@Entity
@Table(name = "jogador")
@Getter
@Setter
@NoArgsConstructor

public class Jogador {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Column(nullable = false, length = 60)
    private String nome;

    @Column(length = 11)
    private String telefone; // só números

    @NotNull
    @Min(1)
    @Max(5)
    @Column(nullable = false)
    private Integer estrelas; // última estrela definida

    private String foto; // endereço da imagem

    @Column(nullable = false)
    private boolean ativo = true;
}