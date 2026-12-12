package com.example.FarmBasket.Service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.FarmBasket.Exception.ResourceNotFoundException;
import com.example.FarmBasket.Model.Farmer;
import com.example.FarmBasket.Repository.FarmerRepository;
import com.example.FarmBasket.Repository.ProductRepository;

@Service
public class FarmerService {

    @Autowired
    private FarmerRepository farmerRepo;

    @Autowired
    private ProductRepository productRepo;

    // Save Farmer
    public Farmer saveFarmer(Farmer f) {
        return farmerRepo.save(f);
    }

    // Get All Farmers
    public List<Farmer> getAllFarmer() {
        return farmerRepo.findAll();
    }

    // Get Farmer By ID
    public Farmer getFarmerById(Integer id) {
        return farmerRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Farmer not found with ID: " + id
                ));
    }

    // Search Farmer By Name
    public List<Farmer> searchFarmerByName(String name) {

        List<Farmer> farmers = farmerRepo.findAll();

        return farmers.stream()
                .filter(f -> f.getFarmername() != null &&
                        f.getFarmername().toLowerCase()
                                .contains(name.toLowerCase()))
                .collect(Collectors.toList());
    }

    // Check Farmer Has Products
    public boolean hasProducts(Integer farmerId) {
        return productRepo.existsByFarmerFarmerid(farmerId);
    }

    // Delete Farmer
    public void deleteFarmer(Integer id) {

        Farmer farmer = farmerRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Farmer not found with ID: " + id
                ));

        farmerRepo.delete(farmer);
    }
}
