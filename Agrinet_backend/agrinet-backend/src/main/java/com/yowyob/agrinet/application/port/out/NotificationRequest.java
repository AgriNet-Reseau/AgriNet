package com.yowyob.agrinet.application.port.out;

import java.util.UUID;

public record NotificationRequest(
        UUID tenantId,
        UUID recipientId,
        String eventKey,
        String title,
        String message) {
}