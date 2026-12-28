package com.yowyob.agrinet.adapter.out.persistence;

import static org.assertj.core.api.Assertions.assertThat;

import java.util.UUID;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.condition.EnabledIfEnvironmentVariable;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.r2dbc.core.DatabaseClient;
import com.yowyob.agrinet.application.port.out.NotificationPort;
import com.yowyob.agrinet.application.port.out.NotificationRequest;

@SpringBootTest
@EnabledIfEnvironmentVariable(named = "DB_PASSWORD", matches = ".+")
class NotificationPersistenceAdapterTest {

    @Autowired
    NotificationPort notifications;

    @Autowired
    DatabaseClient db;

    @Test
    void leMemeEvenementNestEnregistreQuUneFois() {
        UUID tenant = UUID.randomUUID();
        var request = new NotificationRequest(tenant, UUID.randomUUID(),
                "essai", "Test", "Bonjour");

        notifications.send(request).block();
        notifications.send(request).block();

        Long total = db.sql("SELECT COUNT(*) FROM notification WHERE tenant_id = :t")
                .bind("t", tenant)
                .map(row -> row.get(0, Long.class))
                .one()
                .block();

        assertThat(total).isEqualTo(1L);

        db.sql("DELETE FROM notification WHERE tenant_id = :t")
                .bind("t", tenant)
                .then()
                .block();
    }
}
