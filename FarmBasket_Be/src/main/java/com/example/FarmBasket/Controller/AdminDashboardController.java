package com.example.FarmBasket.Controller;

import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.FarmBasket.Repository.FarmerRepository;
import com.example.FarmBasket.Repository.OrderRepository;
import com.example.FarmBasket.Repository.ProductRepository;
import com.example.FarmBasket.Repository.UserRepository;

@RestController
@RequestMapping("/admin")
@CrossOrigin(origins = "*")
public class AdminDashboardController {

    @Autowired
    private UserRepository userRepo;

    @Autowired
    private FarmerRepository farmerRepo;

    @Autowired
    private ProductRepository productRepo;

    @Autowired
    private OrderRepository orderRepo;

    // Admin Dashboard Statistics
    @GetMapping("/dashboard")
    public ResponseEntity<Map<String, Long>> getDashboardStats() {

        Map<String, Long> stats = new HashMap<>();

        stats.put("totalUsers", userRepo.count());

        stats.put("totalFarmers", farmerRepo.count());

        stats.put("totalProducts", productRepo.count());

        stats.put("totalOrders", orderRepo.count());

        return ResponseEntity.ok(stats);
    }
}