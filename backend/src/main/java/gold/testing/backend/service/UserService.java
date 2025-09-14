package gold.testing.backend.service;

import java.util.List;

import gold.testing.backend.model.User;


public interface  UserService {
    public String createUser(User c);
    public boolean  updateUser(int c, User a);
    public boolean deleteUser(int UserId);
    public User getUser(int UserId);
    public List<User> getAllUser();
}
