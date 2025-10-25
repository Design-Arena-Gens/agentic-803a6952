package com.cakeshop.backend.service;

import com.cakeshop.backend.dto.PagedResponse;
import com.cakeshop.backend.dto.ProductRequest;
import com.cakeshop.backend.dto.ProductResponse;
import com.cakeshop.backend.dto.ReviewResponse;
import com.cakeshop.backend.entity.Product;
import com.cakeshop.backend.entity.Review;
import com.cakeshop.backend.exception.ResourceNotFoundException;
import com.cakeshop.backend.repository.ProductRepository;
import com.cakeshop.backend.repository.ReviewRepository;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ProductService {

    private final ProductRepository productRepository;
    private final ReviewRepository reviewRepository;

    public ProductService(ProductRepository productRepository, ReviewRepository reviewRepository) {
        this.productRepository = productRepository;
        this.reviewRepository = reviewRepository;
    }

    public PagedResponse<ProductResponse> getProducts(int page, int size, String category) {
        Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "createdAt"));
        Page<Product> productPage;
        if (category != null && !category.isBlank()) {
            productPage = productRepository.findByCategoryIgnoreCaseAndActiveTrue(category, pageable);
        } else {
            productPage = productRepository.findByActiveTrue(pageable);
        }

        List<ProductResponse> content = productPage.getContent().stream()
                .map(product -> mapToResponse(product, false))
                .collect(Collectors.toList());

        return new PagedResponse<>(
                content,
                productPage.getTotalElements(),
                productPage.getTotalPages(),
                productPage.getNumber(),
                productPage.getSize(),
                productPage.isLast()
        );
    }

    public ProductResponse getProductBySlug(String slug) {
        Product product = productRepository.findBySlug(slug)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found"));
        return mapToResponse(product, true);
    }

    public ProductResponse getProductById(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found"));
        return mapToResponse(product, true);
    }

    @Transactional
    public ProductResponse createProduct(ProductRequest request) {
        Product product = new Product();
        copyProductFields(request, product);
        product.setCreatedAt(LocalDateTime.now());
        product.setUpdatedAt(LocalDateTime.now());
        Product saved = productRepository.save(product);
        return mapToResponse(saved, false);
    }

    @Transactional
    public ProductResponse updateProduct(Long productId, ProductRequest request) {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found"));
        copyProductFields(request, product);
        product.setUpdatedAt(LocalDateTime.now());
        Product saved = productRepository.save(product);
        return mapToResponse(saved, false);
    }

    @Transactional
    public void deleteProduct(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found"));
        productRepository.delete(product);
    }

    public List<ProductResponse> getFeaturedProducts() {
        return productRepository.findAll().stream()
                .filter(product -> Boolean.TRUE.equals(product.getFeatured()))
                .map(product -> mapToResponse(product, false))
                .collect(Collectors.toList());
    }

    private void copyProductFields(ProductRequest request, Product product) {
        product.setName(request.getName());
        product.setSlug(request.getSlug());
        product.setDescription(request.getDescription());
        product.setPrice(request.getPrice() != null ? request.getPrice() : BigDecimal.ZERO);
        product.setImageUrl(request.getImageUrl());
        product.setCategory(request.getCategory());
        product.setStock(request.getStock());
        product.setFeatured(request.getFeatured() != null ? request.getFeatured() : Boolean.FALSE);
        product.setActive(request.getActive() != null ? request.getActive() : Boolean.TRUE);
    }

    private ProductResponse mapToResponse(Product product, boolean includeReviews) {
        ProductResponse response = new ProductResponse();
        response.setId(product.getId());
        response.setName(product.getName());
        response.setSlug(product.getSlug());
        response.setDescription(product.getDescription());
        response.setPrice(product.getPrice());
        response.setImageUrl(product.getImageUrl());
        response.setCategory(product.getCategory());
        response.setStock(product.getStock());
        response.setActive(product.getActive());
        response.setFeatured(product.getFeatured());
        response.setCreatedAt(product.getCreatedAt());
        response.setUpdatedAt(product.getUpdatedAt());
        List<Review> reviews = reviewRepository.findByProductIdOrderByCreatedAtDesc(product.getId());
        if (reviews != null && !reviews.isEmpty()) {
            double average = reviews.stream().mapToInt(Review::getRating).average().orElse(0.0);
            response.setAverageRating(average);
            response.setReviewCount(reviews.size());
            if (includeReviews) {
                response.setReviews(reviews.stream().map(this::mapReview).collect(Collectors.toList()));
            }
        } else {
            response.setAverageRating(0.0);
            response.setReviewCount(0);
        }
        return response;
    }

    private ReviewResponse mapReview(Review review) {
        ReviewResponse response = new ReviewResponse();
        response.setId(review.getId());
        response.setRating(review.getRating());
        response.setComment(review.getComment());
        response.setCreatedAt(review.getCreatedAt());
        if (review.getUser() != null) {
            response.setUserId(review.getUser().getId());
            response.setUserName(review.getUser().getFirstName() + " " + review.getUser().getLastName());
        }
        return response;
    }
}
