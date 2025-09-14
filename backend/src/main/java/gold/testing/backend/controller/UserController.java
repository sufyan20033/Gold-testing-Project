package gold.testing.backend.controller;

import java.util.List;
import java.util.NoSuchElementException;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import gold.testing.backend.model.User;
import gold.testing.backend.service.UserService;


@RestController
@RequestMapping("/user")
public class UserController {
    UserService UserService;

    


    public UserController(UserService c){
        UserService = c;
    }

   @GetMapping("{UserId}")
public ResponseEntity<?> getUserDetails(@PathVariable("UserId") int userId) {
    try {
        User user = UserService.getUser(userId); // This may throw NoSuchElementException
        return ResponseEntity.ok(user);
    } catch (NoSuchElementException e) {
        return ResponseEntity.ok("No record found");
    }
}





    @GetMapping()
public ResponseEntity<?> getAllUsers() {
    List<User> users = UserService.getAllUser();
    if (users == null || users.isEmpty()) {
        return ResponseEntity.ok("No record found");
    }
    return ResponseEntity.ok(users);
}


    @PostMapping("/createUser")
public ResponseEntity<String> createUser(@RequestBody User c) {
    try {
        // Basic null or validation check
        if (c.getUserName() == null || c.getUserName().trim().isEmpty()) {
            return ResponseEntity.badRequest().body("User name cannot be empty");
        }

        // Call service layer
        UserService.createUser(c);
        return ResponseEntity.status(HttpStatus.CREATED).body("User has been created successfully");

    } catch (IllegalArgumentException e) {
        // For business rule violations
        return ResponseEntity.badRequest().body("Invalid input: " + e.getMessage());

    } catch (Exception e) {
        // For unexpected errors
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                             .body("An error occurred while creating the user");
    }
}


    @PutMapping("/updateUser/{userId}")
public ResponseEntity<?> updateUser(
        @PathVariable int userId,
        @RequestBody User updatedData) {

    try {
        boolean updated = UserService.updateUser(userId, updatedData);
        if (!updated) {
            return ResponseEntity.ok("No record found to update");
        }
        return ResponseEntity.ok("User has been updated successfully");
    } catch (Exception e) {
        e.printStackTrace();
        return ResponseEntity.status(500).body("An unexpected error occurred while updating user");
    }
}


@DeleteMapping("/deleteUser/{UserId}")
public ResponseEntity<?> deleteUser(@PathVariable("UserId") int userId) {
    try {
        boolean deleted = UserService.deleteUser(userId);
        if (!deleted) {
            return ResponseEntity.ok("No record found to delete");
        }
        System.out.println("User deleted with ID: " + userId);
        return ResponseEntity.ok("User has been deleted successfully");
    } 
    catch (IllegalArgumentException e) {
        return ResponseEntity.badRequest().body("Invalid user ID provided");
    } 
    catch (Exception e) {
        e.printStackTrace();
        return ResponseEntity.status(500).body("An unexpected error occurred while deleting user");
    }
}

}


