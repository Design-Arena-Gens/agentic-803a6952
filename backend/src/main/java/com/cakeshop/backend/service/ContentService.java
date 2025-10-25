package com.cakeshop.backend.service;

import com.cakeshop.backend.dto.SiteContentRequest;
import com.cakeshop.backend.dto.SiteContentResponse;
import com.cakeshop.backend.entity.SiteContent;
import com.cakeshop.backend.exception.ResourceNotFoundException;
import com.cakeshop.backend.repository.SiteContentRepository;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ContentService {

    private final SiteContentRepository siteContentRepository;

    public ContentService(SiteContentRepository siteContentRepository) {
        this.siteContentRepository = siteContentRepository;
    }

    @Transactional
    public SiteContentResponse upsertContent(SiteContentRequest request) {
        SiteContent content = siteContentRepository.findBySlug(request.getSlug())
                .orElse(new SiteContent());
        content.setSlug(request.getSlug());
        content.setTitle(request.getTitle());
        content.setBody(request.getBody());
        content.setUpdatedAt(LocalDateTime.now());
        SiteContent saved = siteContentRepository.save(content);
        return map(saved);
    }

    public SiteContentResponse getBySlug(String slug) {
        SiteContent content = siteContentRepository.findBySlug(slug)
                .orElseThrow(() -> new ResourceNotFoundException("Content not found"));
        return map(content);
    }

    public List<SiteContentResponse> getAll() {
        return siteContentRepository.findAll().stream()
                .map(this::map)
                .collect(Collectors.toList());
    }

    @Transactional
    public void delete(Long id) {
        siteContentRepository.deleteById(id);
    }

    private SiteContentResponse map(SiteContent content) {
        SiteContentResponse response = new SiteContentResponse();
        response.setId(content.getId());
        response.setSlug(content.getSlug());
        response.setTitle(content.getTitle());
        response.setBody(content.getBody());
        response.setUpdatedAt(content.getUpdatedAt());
        return response;
    }
}

