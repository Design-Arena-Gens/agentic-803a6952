package com.cakeshop.backend.service;

import com.cakeshop.backend.dto.OrderItemRequest;
import com.cakeshop.backend.dto.OrderItemResponse;
import com.cakeshop.backend.dto.OrderRequest;
import com.cakeshop.backend.dto.OrderResponse;
import com.cakeshop.backend.dto.PagedResponse;
import com.cakeshop.backend.entity.Order;
import com.cakeshop.backend.entity.OrderItem;
import com.cakeshop.backend.entity.Product;
import com.cakeshop.backend.entity.User;
import com.cakeshop.backend.exception.BadRequestException;
import com.cakeshop.backend.exception.ResourceNotFoundException;
import com.cakeshop.backend.repository.OrderRepository;
import com.cakeshop.backend.repository.ProductRepository;
import com.cakeshop.backend.repository.UserRepository;
import com.cakeshop.backend.util.OrderStatus;
import com.cakeshop.backend.util.SecurityUtils;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class OrderService {

    private static final BigDecimal TAX_RATE = new BigDecimal("0.08");

    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public OrderService(OrderRepository orderRepository,
                        ProductRepository productRepository,
                        UserRepository userRepository) {
        this.orderRepository = orderRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public OrderResponse createOrder(OrderRequest request) {
        String email = SecurityUtils.getCurrentUserEmail();
        if (email == null) {
            throw new BadRequestException("Current user not found");
        }
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        Order order = new Order();
        order.setUser(user);
        order.setPaymentIntentId(request.getPaymentIntentId());
        order.setPaymentStatus("PAID");
        order.setStatus(OrderStatus.PROCESSING);
        order.setShippingFullName(request.getFullName());
        order.setShippingLine1(request.getAddressLine1());
        order.setShippingLine2(request.getAddressLine2());
        order.setShippingCity(request.getCity());
        order.setShippingState(request.getState());
        order.setShippingPostalCode(request.getPostalCode());
        order.setShippingCountry(request.getCountry());
        order.setContactPhone(request.getPhone());
        order.setCreatedAt(LocalDateTime.now());
        order.setUpdatedAt(LocalDateTime.now());

        List<OrderItem> orderItems = new ArrayList<>();
        BigDecimal subtotal = BigDecimal.ZERO;
        for (OrderItemRequest itemRequest : request.getItems()) {
            Product product = productRepository.findById(itemRequest.getProductId())
                    .orElseThrow(() -> new ResourceNotFoundException("Product not found"));
            if (product.getStock() != null && product.getStock() < itemRequest.getQuantity()) {
                throw new BadRequestException("Insufficient stock for product " + product.getName());
            }
            BigDecimal unitPrice = product.getPrice();
            BigDecimal lineTotal = unitPrice.multiply(BigDecimal.valueOf(itemRequest.getQuantity()));
            subtotal = subtotal.add(lineTotal);

            OrderItem orderItem = new OrderItem();
            orderItem.setOrder(order);
            orderItem.setProduct(product);
            orderItem.setQuantity(itemRequest.getQuantity());
            orderItem.setUnitPrice(unitPrice);
            orderItem.setLineTotal(lineTotal);
            orderItem.setProductNameSnapshot(product.getName());
            orderItem.setProductImageSnapshot(product.getImageUrl());
            orderItems.add(orderItem);

            if (product.getStock() != null) {
                product.setStock(product.getStock() - itemRequest.getQuantity());
                productRepository.save(product);
            }
        }

        BigDecimal tax = subtotal.multiply(TAX_RATE).setScale(2, RoundingMode.HALF_UP);
        BigDecimal shipping = subtotal.compareTo(new BigDecimal("200.00")) >= 0 ? BigDecimal.ZERO : new BigDecimal("14.99");
        BigDecimal total = subtotal.add(tax).add(shipping);
        order.setSubtotal(subtotal);
        order.setTax(tax);
        order.setShipping(shipping);
        order.setTotal(total);
        order.setItems(orderItems);

        Order savedOrder = orderRepository.save(order);
        return map(savedOrder);
    }

    public PagedResponse<OrderResponse> getUserOrders(int page, int size) {
        String email = SecurityUtils.getCurrentUserEmail();
        if (email == null) {
            throw new BadRequestException("Current user not found");
        }
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "createdAt"));
        Page<Order> orders = orderRepository.findByUserId(user.getId(), pageable);
        return new PagedResponse<>(
                orders.stream().map(this::map).collect(Collectors.toList()),
                orders.getTotalElements(),
                orders.getTotalPages(),
                orders.getNumber(),
                orders.getSize(),
                orders.isLast()
        );
    }

    public PagedResponse<OrderResponse> getAllOrders(int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "createdAt"));
        Page<Order> orders = orderRepository.findAll(pageable);
        return new PagedResponse<>(
                orders.stream().map(this::map).collect(Collectors.toList()),
                orders.getTotalElements(),
                orders.getTotalPages(),
                orders.getNumber(),
                orders.getSize(),
                orders.isLast()
        );
    }

    public OrderResponse getOrderById(Long orderId) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found"));
        return map(order);
    }

    @Transactional
    public OrderResponse updateOrderStatus(Long orderId, OrderStatus status) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found"));
        order.setStatus(status);
        order.setUpdatedAt(LocalDateTime.now());
        Order saved = orderRepository.save(order);
        return map(saved);
    }

    private OrderResponse map(Order order) {
        OrderResponse response = new OrderResponse();
        response.setId(order.getId());
        response.setStatus(order.getStatus());
        response.setSubtotal(order.getSubtotal());
        response.setTax(order.getTax());
        response.setShipping(order.getShipping());
        response.setTotal(order.getTotal());
        response.setPaymentIntentId(order.getPaymentIntentId());
        response.setPaymentStatus(order.getPaymentStatus());
        response.setShippingFullName(order.getShippingFullName());
        response.setShippingLine1(order.getShippingLine1());
        response.setShippingLine2(order.getShippingLine2());
        response.setShippingCity(order.getShippingCity());
        response.setShippingState(order.getShippingState());
        response.setShippingPostalCode(order.getShippingPostalCode());
        response.setShippingCountry(order.getShippingCountry());
        response.setContactPhone(order.getContactPhone());
        response.setCreatedAt(order.getCreatedAt());
        response.setUpdatedAt(order.getUpdatedAt());
        List<OrderItemResponse> items = order.getItems().stream()
                .map(this::mapItem)
                .collect(Collectors.toList());
        response.setItems(items);
        return response;
    }

    private OrderItemResponse mapItem(OrderItem item) {
        OrderItemResponse response = new OrderItemResponse();
        response.setId(item.getId());
        response.setProductId(item.getProduct() != null ? item.getProduct().getId() : null);
        response.setName(item.getProductNameSnapshot());
        response.setImageUrl(item.getProductImageSnapshot());
        response.setQuantity(item.getQuantity());
        response.setUnitPrice(item.getUnitPrice());
        response.setLineTotal(item.getLineTotal());
        return response;
    }
}
