package com.haibazo.backend.controller;

import com.haibazo.backend.entity.Author;
import com.haibazo.backend.repository.AuthorRepository;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/authors")
@CrossOrigin(origins = "*")
public class AuthorController {

    @Autowired
    private AuthorRepository authorRepository;

    // Lấy danh sách có phân trang (mặc định trang 0, mỗi trang 5 phần tử)
    @GetMapping
    public Page<AuthorRepository.AuthorInterface> getAllAuthors(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size) {
        return authorRepository.findAllWithBookCount(PageRequest.of(page, size));
    }

    // Thêm mới (Có @Valid để bắt lỗi trống tên)
    @PostMapping
    public ResponseEntity<?> createAuthor(@Valid @RequestBody Author author) {
        return ResponseEntity.ok(authorRepository.save(author));
    }

    // Cập nhật sửa đổi
    @PutMapping("/{id}")
    public ResponseEntity<?> updateAuthor(@PathVariable Long id, @Valid @RequestBody Author authorDetails) {
        return authorRepository.findById(id).map(author -> {
            author.setName(authorDetails.getName());
            return ResponseEntity.ok(authorRepository.save(author));
        }).orElse(ResponseEntity.notFound().build());
    }

    // Xóa tác giả
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteAuthor(@PathVariable Long id) {
        return authorRepository.findById(id).map(author -> {
            authorRepository.delete(author);
            return ResponseEntity.ok().build();
        }).orElse(ResponseEntity.notFound().build());
    }
}