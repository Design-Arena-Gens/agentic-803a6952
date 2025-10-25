package com.cakeshop.backend.service;

import com.cakeshop.backend.dto.OrderItemRequest;
import com.cakeshop.backend.dto.PaymentIntentRequest;
import com.cakeshop.backend.dto.PaymentIntentResponse;
import com.cakeshop.backend.entity.Product;
import com.cakeshop.backend.exception.BadRequestException;
import com.cakeshop.backend.exception.ResourceNotFoundException;
import com.cakeshop.backend.repository.ProductRepository;
import com.stripe.Stripe;
import com.stripe.exception.StripeException;
import com.stripe.model.PaymentIntent;
import jakarta.annotation.PostConstruct;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

@Service
public class PaymentService {

    @Value("${stripe.secret-key:}")
    private String stripeSecretKey;

    private final ProductRepository productRepository;

    public PaymentService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    @PostConstruct
    public void init() {
        if (StringUtils.hasText(stripeSecretKey)) {
            Stripe.apiKey = stripeSecretKey;
        }
    }

    public PaymentIntentResponse createPaymentIntent(PaymentIntentRequest request) {
        if (request.getItems() == null || request.getItems().isEmpty()) {
            throw new BadRequestException("Cart cannot be empty");
        }
        if (!StringUtils.hasText(stripeSecretKey)) {
            throw new BadRequestException("Stripe secret key is not configured");
        }
        BigDecimal subtotal = calculateSubtotal(request.getItems());
        BigDecimal tax = subtotal.multiply(new BigDecimal("0.08")).setScale(2, RoundingMode.HALF_UP);
        BigDecimal shipping = subtotal.compareTo(new BigDecimal("200.00")) >= 0 ? BigDecimal.ZERO : new BigDecimal("14.99");
        BigDecimal total = subtotal.add(tax).add(shipping);
        long amountInCents = total.multiply(new BigDecimal("100")).setScale(0, RoundingMode.HALF_UP).longValue();

        Map<String, Object> params = new HashMap<>();
        params.put("amount", amountInCents);
        params.put("currency", "usd");
        params.put("payment_method_types", List.of("card"));
        params.put("metadata", Map.of("integration_check", "accept_a_payment"));

        try {
            PaymentIntent intent = PaymentIntent.create(params);
            return new PaymentIntentResponse(intent.getClientSecret(), intent.getAmount(), intent.getCurrency());
        } catch (StripeException ex) {
            throw new BadRequestException("Failed to create payment intent: " + ex.getMessage());
        }
    }

    private BigDecimal calculateSubtotal(List<OrderItemRequest> items) {
        BigDecimal subtotal = BigDecimal.ZERO;
        for (OrderItemRequest item : items) {
            Product product = productRepository.findById(item.getProductId())
                    .orElseThrow(() -> new ResourceNotFoundException("Product not found"));
            subtotal = subtotal.add(product.getPrice().multiply(BigDecimal.valueOf(item.getQuantity())));
        }
        return subtotal;
    }
}
