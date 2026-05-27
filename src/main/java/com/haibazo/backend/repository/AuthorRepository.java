package com.haibazo.backend.repository;

import com.haibazo.backend.entity.Author;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

@Repository
public interface AuthorRepository extends JpaRepository<Author, Long> {

    // Custom query để vừa lấy tác giả vừa đếm số sách của họ (Dùng cho trang List)
    @Query("SELECT a.id as id, a.name as name, COUNT(b.id) as bookCount " +
           "FROM Author a LEFT JOIN Book b ON b.author.id = a.id " +
           "GROUP BY a.id, a.name")
    Page<AuthorInterface> findAllWithBookCount(Pageable pageable);

    // Interface phụ trợ để hứng dữ liệu trả về
    interface AuthorInterface {
        Long getId();
        String getName();
        Long getBookCount();
    }
}