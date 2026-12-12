package com.example.FarmBasket.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.FarmBasket.Exception.ResourceNotFoundException;
import com.example.FarmBasket.Model.Category;
import com.example.FarmBasket.Model.Farmer;
import com.example.FarmBasket.Model.Product;
import com.example.FarmBasket.Repository.CategoryRepository;
import com.example.FarmBasket.Repository.FarmerRepository;
import com.example.FarmBasket.Service.ProductService;

@RestController
@RequestMapping("/product")
@CrossOrigin(origins = "*")
public class ProductController {

    @Autowired
    private ProductService productService;

    @Autowired
    private FarmerRepository farmerrepo;

    @Autowired
    private CategoryRepository categoryrepo;

    // Add Product
    @PostMapping("/save/{farmerId}/{categoryId}")
    public ResponseEntity<?> saveProduct(
            @PathVariable Integer farmerId,
            @PathVariable Integer categoryId,
            @RequestBody Product p) {

        Farmer farmer = farmerrepo.findById(farmerId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Farmer not found with ID: " + farmerId));

        Category category = categoryrepo.findById(categoryId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Category not found with ID: " + categoryId));

        p.setFarmer(farmer);
        p.setCategory(category);

        productService.saveProduct(p);

        return ResponseEntity.ok("Product saved successfully");
    }

    // Get All Products
    @GetMapping("/all")
    public List<Product> getAllProducts() {
        return productService.getAllProduct();
    }

    // Get Product By ID
    @GetMapping("/{id}")
    public ResponseEntity<Product> getProductById(
            @PathVariable Integer id) {

        Product product = productService.getProductById(id);

        return ResponseEntity.ok(product);
    }

    // Search Product By Name
    @GetMapping("/search/{name}")
    public ResponseEntity<List<Product>> searchProductByName(
            @PathVariable String name) {

        List<Product> products =
                productService.searchProductByName(name);

        return ResponseEntity.ok(products);
    }

    // Get Products By Farmer ID
    @GetMapping("/farmer/{farmerId}")
    public List<Product> getProductsByFarmer(
            @PathVariable Integer farmerId) {

        return productService.getAllProduct()
                .stream()
                .filter(p -> p.getFarmer() != null &&
                        p.getFarmer().getFarmerid() != null &&
                        p.getFarmer().getFarmerid().equals(farmerId))
                .toList();
    }

    // Get Products By Category ID
    @GetMapping("/category/{categoryId}")
    public List<Product> getProductsByCategory(
            @PathVariable Integer categoryId) {

        return productService.getAllProduct()
                .stream()
                .filter(p -> p.getCategory() != null &&
                        p.getCategory().getCategoryid() != null &&
                        p.getCategory().getCategoryid().equals(categoryId))
                .toList();
    }

    // Farmer Update Product
    @PutMapping("/update/{id}/{farmerId}")
    public ResponseEntity<?> updateProduct(
            @PathVariable Integer id,
            @PathVariable Integer farmerId,
            @RequestBody Product p) {

        Product existingProduct = productService.getProductById(id);

        if (existingProduct.getFarmer() == null ||
                !existingProduct.getFarmer().getFarmerid().equals(farmerId)) {

            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body("You cannot update this product");
        }

        if (p.getProductname() != null &&
                !p.getProductname().isBlank()) {
            existingProduct.setProductname(p.getProductname());
        }

        if (p.getDescription() != null &&
                !p.getDescription().isBlank()) {
            existingProduct.setDescription(p.getDescription());
        }

        if (p.getPrice() != null) {
            existingProduct.setPrice(p.getPrice());
        }

        if (p.getQuantity() != null) {
            existingProduct.setQuantity(p.getQuantity());
        }

        if (p.getImage() != null &&
                !p.getImage().isBlank()) {
            existingProduct.setImage(p.getImage());
        }

        if (p.getCategory() != null &&
                p.getCategory().getCategoryid() != null) {

            Integer categoryId = p.getCategory().getCategoryid();

            Category category = categoryrepo.findById(categoryId)
                    .orElseThrow(() -> new ResourceNotFoundException(
                            "Category not found with ID: " + categoryId));

            existingProduct.setCategory(category);
        }

        productService.saveProduct(existingProduct);

        return ResponseEntity.ok("Product updated successfully");
    }

    // Farmer Delete Product
    @DeleteMapping("/delete/{id}/{farmerId}")
    public ResponseEntity<?> deleteProduct(
            @PathVariable Integer id,
            @PathVariable Integer farmerId) {

        Product existingProduct = productService.getProductById(id);

        if (existingProduct.getFarmer() == null ||
                !existingProduct.getFarmer().getFarmerid().equals(farmerId)) {

            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body("You cannot delete this product");
        }

        productService.deleteProduct(id);

        return ResponseEntity.ok("Product deleted successfully");
    }

    // Admin Update Product
    @PutMapping("/admin/update/{id}")
    public ResponseEntity<?> adminUpdateProduct(
            @PathVariable Integer id,
            @RequestBody Product p) {

        Product existingProduct = productService.getProductById(id);

        if (p.getProductname() != null &&
                !p.getProductname().isBlank()) {
            existingProduct.setProductname(p.getProductname());
        }

        if (p.getDescription() != null &&
                !p.getDescription().isBlank()) {
            existingProduct.setDescription(p.getDescription());
        }

        if (p.getPrice() != null) {
            existingProduct.setPrice(p.getPrice());
        }

        if (p.getQuantity() != null) {
            existingProduct.setQuantity(p.getQuantity());
        }

        if (p.getImage() != null &&
                !p.getImage().isBlank()) {
            existingProduct.setImage(p.getImage());
        }

        if (p.getCategory() != null &&
                p.getCategory().getCategoryid() != null) {

            Integer categoryId = p.getCategory().getCategoryid();

            Category category = categoryrepo.findById(categoryId)
                    .orElseThrow(() -> new ResourceNotFoundException(
                            "Category not found with ID: " + categoryId));

            existingProduct.setCategory(category);
        }

        productService.saveProduct(existingProduct);

        return ResponseEntity.ok("Product updated successfully");
    }

    // Admin Delete Product
    @DeleteMapping("/admin/delete/{id}")
    public ResponseEntity<?> adminDeleteProduct(
            @PathVariable Integer id) {

        productService.getProductById(id);

        productService.deleteProduct(id);

        return ResponseEntity.ok("Product deleted successfully");
    }
}
