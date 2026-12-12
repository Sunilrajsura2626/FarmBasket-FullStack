package com.example.FarmBasket.Controller;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.FarmBasket.Model.Login;
import com.example.FarmBasket.Model.User;
import com.example.FarmBasket.Repository.UserRepository;
import com.example.FarmBasket.Service.JwtService;
import com.example.FarmBasket.Service.UserService;

@RestController
@RequestMapping("/user")
@CrossOrigin(origins = "*")
public class UserController {

    @Autowired
    private UserRepository userrepo;

    @Autowired
    private UserService userService;

    @Autowired
    private JwtService jwtService;

    @Value("${admin.setup.key:}")
    private String adminSetupKey;

    private final BCryptPasswordEncoder encoder =
            new BCryptPasswordEncoder();

    // Normal User Signup
    @PostMapping("/signup")
    public ResponseEntity<?> userSignUp(@RequestBody User u) {

        if (userrepo.findByEmail(u.getEmail()).isPresent()) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body("Email already exists");
        }

        u.setRole("CUSTOMER");
        u.setPassword(encoder.encode(u.getPassword()));

        userrepo.save(u);

        return ResponseEntity.ok("Successfully signed up");
    }

    // Farmer Registration
    @PostMapping("/farmer/signup")
    public ResponseEntity<?> farmerSignUp(@RequestBody User u) {

        if (userrepo.findByEmail(u.getEmail()).isPresent()) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body("Email already exists");
        }

        u.setRole("FARMER");
        u.setPassword(encoder.encode(u.getPassword()));

        userrepo.save(u);

        return ResponseEntity.ok("Farmer registered successfully");
    }

    // Secure Admin Creation - Maximum 3 Admins
    @PostMapping("/admin/create")
    public ResponseEntity<?> createAdmin(
            @RequestBody User u,
            @RequestHeader(value = "X-Admin-Setup-Key", required = false)
            String providedKey) {

        // Check setup key configuration
        if (adminSetupKey == null || adminSetupKey.isBlank()) {
            return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE)
                    .body("Admin setup key is not configured");
        }

        // Verify setup key
        if (providedKey == null ||
                !MessageDigest.isEqual(
                        adminSetupKey.getBytes(StandardCharsets.UTF_8),
                        providedKey.getBytes(StandardCharsets.UTF_8))) {

            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body("Invalid admin setup key");
        }

        // Validate required fields
        if (u.getUsername() == null || u.getUsername().isBlank() ||
                u.getEmail() == null || u.getEmail().isBlank() ||
                u.getPassword() == null || u.getPassword().isBlank()) {

            return ResponseEntity.badRequest()
                    .body("Username, email and password are required");
        }

        // Check duplicate email
        if (userrepo.findByEmail(u.getEmail()).isPresent()) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body("Email already exists");
        }

        // Check maximum Admin limit
        long adminCount = userrepo.countByRole("ADMIN");

        if (adminCount >= 3) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body("Maximum 3 Admin accounts are allowed");
        }

        // Create Admin
        u.setUserid(null);
        u.setRole("ADMIN");
        u.setPassword(encoder.encode(u.getPassword()));

        User savedAdmin = userrepo.save(u);

        Map<String, Object> response = new HashMap<>();

        response.put("message", "Admin account created successfully");
        response.put("userid", savedAdmin.getUserid());
        response.put("username", savedAdmin.getUsername());
        response.put("email", savedAdmin.getEmail());
        response.put("role", savedAdmin.getRole());
        response.put("remainingAdminSlots", 3 - (adminCount + 1));

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    // User Login with JWT Token
    @PostMapping("/login")
    public ResponseEntity<?> userLogin(@RequestBody Login l) {

        Optional<User> user = userrepo.findByEmail(l.getEmail());

        if (user.isPresent()) {

            User existingUser = user.get();

            System.out.println("LOGIN EMAIL: " + existingUser.getEmail());
            System.out.println("LOGIN ROLE: " + existingUser.getRole());

            if (encoder.matches(
                    l.getPassword(),
                    existingUser.getPassword())) {

                String token = jwtService.generateToken(
                        existingUser.getEmail(),
                        existingUser.getRole()
                );

                Map<String, Object> response = new HashMap<>();

                response.put("message", "Login successful");
                response.put("token", token);
                response.put("userid", existingUser.getUserid());
                response.put("username", existingUser.getUsername());
                response.put("email", existingUser.getEmail());
                response.put("phone", existingUser.getPhone());
                response.put("role", existingUser.getRole());

                return ResponseEntity.ok(response);
            }
        }

        return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                .body("Invalid email or password");
    }

    // Get All Users
    @GetMapping("/getall")
    public ResponseEntity<List<User>> getAllUsers() {

        return ResponseEntity.ok(userService.getAllUser());
    }

    // Get User By ID
    @GetMapping("/{id}")
    public ResponseEntity<User> getUserById(
            @PathVariable Integer id) {

        User user = userService.getUserById(id);

        if (user != null) {
            return ResponseEntity.ok(user);
        }

        return ResponseEntity.notFound().build();
    }

    // Get Users By Role
    @GetMapping("/role/{role}")
    public ResponseEntity<List<User>> getUsersByRole(
            @PathVariable String role) {

        List<User> users = userService.getUsersByRole(role);

        return ResponseEntity.ok(users);
    }

    // Update User
    @PutMapping("/update/{id}")
    public ResponseEntity<String> updateUser(
            @PathVariable Integer id,
            @RequestBody User u,
            Authentication authentication) {

        Optional<User> existingUser = userrepo.findById(id);

        if (existingUser.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("User ID not found");
        }

        User oldUser = existingUser.get();

        String loggedInEmail = authentication.getName();

        boolean isAdmin = authentication.getAuthorities()
                .stream()
                .anyMatch(authority ->
                        authority.getAuthority().equals("ROLE_ADMIN"));

        if (!isAdmin && !oldUser.getEmail().equals(loggedInEmail)) {

            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body("You are not allowed to update this user");
        }

        if (u.getEmail() != null &&
                !u.getEmail().isBlank() &&
                !u.getEmail().equals(oldUser.getEmail()) &&
                userrepo.findByEmail(u.getEmail()).isPresent()) {

            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body("Email already exists");
        }

        if (u.getUsername() != null &&
                !u.getUsername().isBlank()) {

            oldUser.setUsername(u.getUsername());
        }

        if (u.getEmail() != null &&
                !u.getEmail().isBlank()) {

            oldUser.setEmail(u.getEmail());
        }

        if (u.getPhone() != null &&
                !u.getPhone().isBlank()) {

            oldUser.setPhone(u.getPhone());
        }

        if (u.getPassword() != null &&
                !u.getPassword().isBlank()) {

            oldUser.setPassword(
                    encoder.encode(u.getPassword()));
        }

        userrepo.save(oldUser);

        return ResponseEntity.ok("User updated successfully");
    }

    // Delete User
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> deleteUser(
            @PathVariable Integer id) {

        Optional<User> existingUser = userrepo.findById(id);

        if (existingUser.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("User ID not found");
        }

        userrepo.delete(existingUser.get());

        return ResponseEntity.ok("User deleted successfully");
    }
}