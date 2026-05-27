package com.haibazo.backend.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Entity
@Table(name = "books")
@Data
public class Book {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Please enter name")
    @Column(nullable = false)
    private String title;

    @NotNull(message = "Please select author")
    @ManyToOne
    @JoinColumn(name = "author_id", nullable = false)
    private Author author;
}