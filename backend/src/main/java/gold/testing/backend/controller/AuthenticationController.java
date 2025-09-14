package gold.testing.backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.AuthenticationException;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import gold.testing.backend.authentication.AuthRequest;
import gold.testing.backend.authentication.AuthResponse;
import gold.testing.backend.authentication.JwtUtil;
import gold.testing.backend.model.User;
import gold.testing.backend.repository.UserRepository;

@RestController
@RequestMapping("/auth")
public class AuthenticationController {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/login")
public AuthResponse login(@RequestBody AuthRequest request) {
    try {
        authenticationManager.authenticate(
            new UsernamePasswordAuthenticationToken(
                request.getUsername(), request.getPassword()
            )
        );
    } catch (AuthenticationException e) {
        throw new RuntimeException("Invalid username or password");
    }

    // ✅ Fetch user from DB
    User user = userRepository.findByUserName(request.getUsername())
            .orElseThrow(() -> new RuntimeException("User not found"));

    // ✅ Generate JWT
    String token = jwtUtil.generateToken(request.getUsername());

    // ✅ Return token + userId + username
    return new AuthResponse(token, user.getUserId(), user.getUserName());
}
}
