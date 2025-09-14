package gold.testing.backend.authentication;

public class AuthResponse {
    private String token;
    private int userId;   // ✅ add this
    private String username; // optional

    public AuthResponse(String token, int userId, String username) {
        this.token = token;
        this.userId = userId;
        this.username = username;
    }

    // Getters & Setters
    public String getToken() { return token; }
    public void setToken(String token) { this.token = token; }

    public int getUserId() { return userId; }
    public void setUserId(int userId) { this.userId = userId; }

    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }
}
