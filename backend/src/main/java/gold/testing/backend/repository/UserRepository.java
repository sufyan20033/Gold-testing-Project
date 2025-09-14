package gold.testing.backend.repository;


import org.springframework.data.jpa.repository.JpaRepository;

import gold.testing.backend.model.User;
import java.util.Optional;

public interface UserRepository extends  JpaRepository<User, Integer>{
    Optional<User> findByUserName(String userName);
};
