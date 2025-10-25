package com.cakeshop.backend.repository;

import com.cakeshop.backend.entity.SiteContent;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SiteContentRepository extends JpaRepository<SiteContent, Long> {
    Optional<SiteContent> findBySlug(String slug);
}

