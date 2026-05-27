package com.haibazo.backend.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Entity
@Table(name = "reviews")
@Data
public class Review {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Please enter review")
    @Column(nullable = false, length = 1000)
    private String content;

    @NotNull(message = "Please select book")
    @ManyToOne
    @JoinColumn(name = "book_id", nullable = false)
    private Book book;
}