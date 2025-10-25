package com.cakeshop.backend.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;
import java.util.List;

public class PaymentIntentRequest {

    @NotEmpty
    @Valid
    private List<OrderItemRequest> items;

    public PaymentIntentRequest() {
    }

    public List<OrderItemRequest> getItems() {
        return items;
    }

    public void setItems(List<OrderItemRequest> items) {
        this.items = items;
    }
}

