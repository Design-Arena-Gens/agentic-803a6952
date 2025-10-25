package com.cakeshop.backend.repository;

import com.cakeshop.backend.entity.Product;
import java.util.Optional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductRepository extends JpaRepository<Product, Long> {
    Optional<Product> findBySlug(String slug);
    Page<Product> findByActiveTrue(Pageable pageable);
    Page<Product> findByCategoryIgnoreCaseAndActiveTrue(String category, Pageable pageable);
}

