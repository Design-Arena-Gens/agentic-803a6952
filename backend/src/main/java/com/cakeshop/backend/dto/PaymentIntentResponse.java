package com.cakeshop.backend.dto;

public class PaymentIntentResponse {
    private String clientSecret;
    private long amount;
    private String currency;

    public PaymentIntentResponse() {
    }

    public PaymentIntentResponse(String clientSecret, long amount, String currency) {
        this.clientSecret = clientSecret;
        this.amount = amount;
        this.currency = currency;
    }

    public String getClientSecret() {
        return clientSecret;
    }

    public void setClientSecret(String clientSecret) {
        this.clientSecret = clientSecret;
    }

    public long getAmount() {
        return amount;
    }

    public void setAmount(long amount) {
        this.amount = amount;
    }

    public String getCurrency() {
        return currency;
    }

    public void setCurrency(String currency) {
        this.currency = currency;
    }
}

