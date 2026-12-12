package com.example.FarmBasket.Repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.FarmBasket.Model.Product;

@Repository
public interface ProductRepository extends JpaRepository<Product, Integer> {

    // Get Products By Farmer ID
    List<Product> findByFarmerFarmerid(Integer farmerId);

    // Get Products By Category ID
    List<Product> findByCategoryCategoryid(Integer categoryId);

    // Check Whether Farmer Has Products
    boolean existsByFarmerFarmerid(Integer farmerId);

    // Check Whether Category Has Products
    boolean existsByCategoryCategoryid(Integer categoryId);

}