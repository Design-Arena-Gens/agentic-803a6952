package com.cakeshop.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class SiteContentRequest {

    @NotBlank
    @Size(max = 100)
    private String slug;

    @NotBlank
    @Size(max = 150)
    private String title;

    @NotBlank
    @Size(max = 4096)
    private String body;

    public SiteContentRequest() {
    }

    public String getSlug() {
        return slug;
    }

    public void setSlug(String slug) {
        this.slug = slug;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getBody() {
        return body;
    }

    public void setBody(String body) {
        this.body = body;
    }
}

