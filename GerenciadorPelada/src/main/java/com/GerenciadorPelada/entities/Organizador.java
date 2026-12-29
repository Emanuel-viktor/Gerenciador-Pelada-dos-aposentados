package com.GerenciadorPelada.entities;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import lombok.*;

@Entity
@Table(name = "organizador")
@Getter
@Setter
@NoArgsConstructor
public class Organizador {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Column(nullable = false, length = 60)
    private String nome;

    @NotBlank
    @Column(nullable = false, unique = true, length = 11)
    private String telefone; // só números

    @NotBlank
    @Column(nullable = false)
    private String senha; // será criptografada pelo sistema
}