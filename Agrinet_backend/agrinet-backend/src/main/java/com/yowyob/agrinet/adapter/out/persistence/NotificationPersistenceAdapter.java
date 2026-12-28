package com.yowyob.agrinet.adapter.out.persistence;

import java.util.UUID;
import org.springframework.r2dbc.core.DatabaseClient;
import org.springframework.stereotype.Component;
import com.yowyob.agrinet.application.port.out.NotificationPort;
import com.yowyob.agrinet.application.port.out.NotificationRequest;
import reactor.core.publisher.Mono;

@Component
public class NotificationPersistenceAdapter implements NotificationPort {

    private final DatabaseClient db;

    public NotificationPersistenceAdapter(DatabaseClient db) {
        this.db = db;
    }

    @Override
    public Mono<Void> send(NotificationRequest request) {
        return db.sql("""
                INSERT INTO notification (id, tenant_id, recipient_id, event_key, title, message)
                VALUES (:id, :tenantId, :recipientId, :eventKey, :title, :message)
                ON CONFLICT (tenant_id, recipient_id, event_key) DO NOTHING
                """)
                .bind("id", UUID.randomUUID())
                .bind("tenantId", request.tenantId())
                .bind("recipientId", request.recipientId())
                .bind("eventKey", request.eventKey())
                .bind("title", request.title())
                .bind("message", request.message())
                .then();
    }
}
