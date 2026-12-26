package com.yowyob.agrinet.application.port.out;

import reactor.core.publisher.Mono;

public interface NotificationPort {
    Mono<Void> send(NotificationRequest request);
}