package gold.testing.backend.implementataion;

import java.util.List;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import gold.testing.backend.model.User;
import gold.testing.backend.repository.UserRepository;
import gold.testing.backend.service.UserService;

@Service
public class UserImplementation implements  UserService{
    UserRepository repo;
    private final PasswordEncoder passwordEncoder;


    public UserImplementation(UserRepository repo, PasswordEncoder passwordEncoder){
        this.repo=repo;
        this.passwordEncoder = passwordEncoder;
    }


    @Override
    public String createUser(User s){
        s.setPassword(passwordEncoder.encode(s.getPassword()));
        repo.save(s);
        return "User Added Successfully";
    }
    @Override
    public boolean updateUser(int userId, User updatedData) {
    if (userId <= 0 || !repo.existsById(userId)) {
        return false; // no record found
    }

    User existingUser = repo.findById(userId).orElse(null);
    if (existingUser == null) {
        return false;
    }

    // Update only the fields you want to allow changes for
    existingUser.setPassword(passwordEncoder.encode(updatedData.getPassword()));

    repo.save(existingUser);
    return true; // updated successfully
}


@Override
public boolean deleteUser(int userId) {
    if (!repo.existsById(userId)) {
        return false; // no record found
    }
    repo.deleteById(userId);
    return true; // deleted successfully
}



    @Override
    public User getUser(int UserId){
        return repo.findById(UserId).get();
    }

    @Override
    public List<User> getAllUser(){
        return repo.findAll();
    };

    

}

