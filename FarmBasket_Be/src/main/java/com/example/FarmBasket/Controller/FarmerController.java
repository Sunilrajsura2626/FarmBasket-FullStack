package com.example.FarmBasket.Controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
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
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.FarmBasket.Model.Farmer;
import com.example.FarmBasket.Repository.FarmerRepository;
import com.example.FarmBasket.Service.FarmerService;
import com.example.FarmBasket.Service.JwtService;

@RestController
@RequestMapping("/farmer")
@CrossOrigin(origins = "*")
public class FarmerController {

    @Autowired
    private FarmerRepository farmerrepo;

    @Autowired
    private FarmerService farmerService;

    @Autowired
    private JwtService jwtService;

    private final BCryptPasswordEncoder encoder =
            new BCryptPasswordEncoder();

    // Save Farmer
    @PostMapping("/save")
    public ResponseEntity<String> saveFarmer(@RequestBody Farmer f) {

        if (farmerrepo.findByEmail(f.getEmail()).isPresent()) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body("Email already exists");
        }

        f.setPassword(encoder.encode(f.getPassword()));

        farmerService.saveFarmer(f);

        return ResponseEntity.ok("Farmer saved successfully");
    }

    // Farmer Login with JWT Token
    @PostMapping("/login")
    public ResponseEntity<?> farmerLogin(@RequestBody Farmer f) {

        Optional<Farmer> farmer =
                farmerrepo.findByEmail(f.getEmail());

        if (farmer.isEmpty()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("Invalid email or password");
        }

        Farmer existingFarmer = farmer.get();

        if (!encoder.matches(
                f.getPassword(),
                existingFarmer.getPassword())) {

            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("Invalid email or password");
        }

        // Generate JWT Token
        String token = jwtService.generateToken(
                existingFarmer.getEmail(),
                "FARMER"
        );

        // Remove Password
        existingFarmer.setPassword(null);

        // Prepare Login Response
        Map<String, Object> response = new HashMap<>();

        response.put("message", "Farmer login successful");
        response.put("token", token);
        response.put("farmerid", existingFarmer.getFarmerid());
        response.put("farmername", existingFarmer.getFarmername());
        response.put("email", existingFarmer.getEmail());
        response.put("phone", existingFarmer.getPhone());
        response.put("farmname", existingFarmer.getFarmname());
        response.put("address", existingFarmer.getAddress());
        response.put("city", existingFarmer.getCity());
        response.put("pincode", existingFarmer.getPincode());

        return ResponseEntity.ok(response);
    }

    // Get All Farmers
    @GetMapping("/getall")
    public List<Farmer> getAllFarmers() {

        List<Farmer> farmers = farmerService.getAllFarmer();

        farmers.forEach(f -> f.setPassword(null));

        return farmers;
    }

    // Get Farmer By ID
    @GetMapping("/{id}")
    public ResponseEntity<?> getFarmerById(
            @PathVariable Integer id) {

        Optional<Farmer> farmer = farmerrepo.findById(id);

        if (farmer.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Farmer ID not found");
        }

        Farmer existingFarmer = farmer.get();

        existingFarmer.setPassword(null);

        return ResponseEntity.ok(existingFarmer);
    }

    // Search Farmer By Name
    @GetMapping("/search/{name}")
    public ResponseEntity<List<Farmer>> searchFarmerByName(
            @PathVariable String name) {

        List<Farmer> farmers =
                farmerService.searchFarmerByName(name);

        farmers.forEach(f -> f.setPassword(null));

        return ResponseEntity.ok(farmers);
    }

  // Update Farmer
@PutMapping("/update/{id}")
public ResponseEntity<String> updateFarmer(
        @PathVariable Integer id,
        @RequestBody Farmer f,
        Authentication authentication) {

    Optional<Farmer> existingFarmer =
            farmerrepo.findById(id);

    if (existingFarmer.isEmpty()) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body("Farmer ID not found");
    }

    Farmer oldFarmer = existingFarmer.get();

    // Get Logged-in Farmer Email
    String loggedInEmail = authentication.getName();

    // Check Farmer Ownership
    if (!oldFarmer.getEmail().equals(loggedInEmail)) {

        return ResponseEntity.status(HttpStatus.FORBIDDEN)
                .body("You are not allowed to update this farmer profile");
    }

    // Check Duplicate Email
    if (f.getEmail() != null &&
            !f.getEmail().isBlank() &&
            !f.getEmail().equals(oldFarmer.getEmail()) &&
            farmerrepo.findByEmail(f.getEmail()).isPresent()) {

        return ResponseEntity.status(HttpStatus.CONFLICT)
                .body("Email already exists");
    }

    // Update Farmer Name
    if (f.getFarmername() != null &&
            !f.getFarmername().isBlank()) {

        oldFarmer.setFarmername(f.getFarmername());
    }

    // Update Email
    if (f.getEmail() != null &&
            !f.getEmail().isBlank()) {

        oldFarmer.setEmail(f.getEmail());
    }

    // Update Phone
    if (f.getPhone() != null &&
            !f.getPhone().isBlank()) {

        oldFarmer.setPhone(f.getPhone());
    }

    // Update Farm Name
    if (f.getFarmname() != null &&
            !f.getFarmname().isBlank()) {

        oldFarmer.setFarmname(f.getFarmname());
    }

    // Update Address
    if (f.getAddress() != null &&
            !f.getAddress().isBlank()) {

        oldFarmer.setAddress(f.getAddress());
    }

    // Update City
    if (f.getCity() != null &&
            !f.getCity().isBlank()) {

        oldFarmer.setCity(f.getCity());
    }

    // Update Pincode
    if (f.getPincode() != null &&
            !f.getPincode().isBlank()) {

        oldFarmer.setPincode(f.getPincode());
    }

    // Update Password
    if (f.getPassword() != null &&
            !f.getPassword().isBlank()) {

        oldFarmer.setPassword(
                encoder.encode(f.getPassword()));
    }

    farmerService.saveFarmer(oldFarmer);

    return ResponseEntity.ok("Farmer updated successfully");
}
    // Delete Farmer By ID
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> deleteFarmer(
            @PathVariable Integer id) {

        farmerService.getFarmerById(id);

        // Check whether farmer has products
        if (farmerService.hasProducts(id)) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body("Cannot delete farmer because products are linked to this farmer. Delete or reassign the products first.");
        }

        farmerService.deleteFarmer(id);

        return ResponseEntity.ok("Farmer deleted successfully");
    }
}