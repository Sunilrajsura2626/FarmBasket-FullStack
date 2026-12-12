package com.example.FarmBasket.Service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.FarmBasket.Exception.ResourceNotFoundException;
import com.example.FarmBasket.Model.Product;
import com.example.FarmBasket.Repository.ProductRepository;

@Service
public class ProductService {

    @Autowired
    private ProductRepository productRepo;

    // Save Product
    public Product saveProduct(Product p) {
        return productRepo.save(p);
    }

    // Get All Products
    public List<Product> getAllProduct() {
        return productRepo.findAll();
    }

    // Get Product By ID
    public Product getProductById(Integer id) {

        return productRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Product not found with ID: " + id
                ));
    }

    // Search Product By Name
    public List<Product> searchProductByName(String name) {

        return productRepo.findAll()
                .stream()
                .filter(p -> p.getProductname() != null &&
                        p.getProductname().toLowerCase()
                                .contains(name.toLowerCase()))
                .collect(Collectors.toList());
    }

    // Delete Product By ID
    public void deleteProduct(Integer id) {

        Product product = productRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Product not found with ID: " + id
                ));

        productRepo.delete(product);
    }
}
