package be.allan.backend.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import be.allan.backend.entity.Incident;

public interface IncidentRepository extends JpaRepository<Incident, Long> {
}