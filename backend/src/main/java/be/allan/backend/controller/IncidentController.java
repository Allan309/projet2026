package be.allan.backend.controller;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/incidents")
public class IncidentController {

    @Autowired
    private IncidentRepository incidentRepository;

    @GetMapping
    public List<Incident> getAll() {
        return incidentRepository.findAll();
    }

    @PostMapping
    public Incident create(@RequestBody Incident incident) {
        return incidentRepository.save(incident);
    }
}