package be.allan.backend.controller;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import be.allan.backend.entity.Incident;
import be.allan.backend.repository.IncidentRepository;
import be.allan.backend.dto.CreateIncidentRequest;
import be.allan.backend.dto.IncidentResponse;

import java.util.List;

@RestController
@RequestMapping("/api/incidents")
public class IncidentController {

    @Autowired
    private IncidentRepository incidentRepository;

    @GetMapping
    public List<IncidentResponse> getAll() {
        return incidentRepository.findAll()
            .stream()
            .map(i -> new IncidentResponse(i.getId(), i.getDescription(), i.getType()))
            .toList();
    }

    @PostMapping
    public IncidentResponse create(@RequestBody CreateIncidentRequest request) {
        Incident incident = new Incident();
        incident.setDescription(request.getDescription());
        incident.setType(request.getType());
        Incident saved = incidentRepository.save(incident);
        return new IncidentResponse(saved.getId(), saved.getDescription(), saved.getType());
    }
}