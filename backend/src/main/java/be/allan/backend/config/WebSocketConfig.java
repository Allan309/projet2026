package be.allan.backend.config;

import be.allan.backend.websocket.IncidentWebSocketHandler;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.socket.config.annotation.*;

@Configuration
@EnableWebSocket
public class WebSocketConfig implements WebSocketConfigurer {

    private final IncidentWebSocketHandler incidentWebSocketHandler;

    public WebSocketConfig(IncidentWebSocketHandler incidentWebSocketHandler) {
        this.incidentWebSocketHandler = incidentWebSocketHandler;
    }

    @Override
    public void registerWebSocketHandlers(WebSocketHandlerRegistry registry) {
        registry.addHandler(incidentWebSocketHandler, "/ws/incidents")
                .setAllowedOrigins("*"); // à restreindre plus tard, quand le frontend sera fixé
    }
}