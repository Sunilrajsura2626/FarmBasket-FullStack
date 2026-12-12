package com.example.FarmBasket.Controller;

import java.io.IOException;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.example.FarmBasket.Model.Product;
import com.example.FarmBasket.Repository.ProductRepository;
import com.example.FarmBasket.Service.ProductImageService;

@RestController
@RequestMapping("/product-image")
@CrossOrigin(origins = "*")
public class ProductImageController {

    @Autowired
    private ProductImageService imageService;

    @Autowired
    private ProductRepository productRepository;

    // Upload Product Image
    @PostMapping("/upload")
    public ResponseEntity<?> uploadProductImage(
            @RequestParam("image") MultipartFile image) {

        try {

            String imageUrl = imageService.uploadImage(image);

            return ResponseEntity.ok(
                    Map.of(
                            "message", "Image uploaded successfully",
                            "imageUrl", imageUrl
                    )
            );

        } catch (Exception e) {

            e.printStackTrace();

            return ResponseEntity.badRequest()
                    .body(Map.of("message",
                            e.getMessage() != null
                            ? e.getMessage()
                            : "Image upload failed"));

        }
    }

    // Update Product Image
    @PutMapping("/update/{productId}/{farmerId}")
    public ResponseEntity<?> updateProductImage(
            @PathVariable Integer productId,
            @PathVariable Integer farmerId,
            @RequestParam("image") MultipartFile image) {

        try {

            Product product = productRepository.findById(productId)
                    .orElseThrow(()
                            -> new RuntimeException("Product not found"));

            if (product.getFarmer() == null
                    || !product.getFarmer().getFarmerid().equals(farmerId)) {

                return ResponseEntity.status(403)
                        .body(Map.of("message", "Access denied"));
            }

            String imageUrl = imageService.uploadImage(image);

            product.setImage(imageUrl);

            productRepository.save(product);

            return ResponseEntity.ok(
                    Map.of(
                            "message", "Product image updated successfully",
                            "imageUrl", imageUrl
                    )
            );

        } catch (IOException e) {

            return ResponseEntity.badRequest()
                    .body(Map.of("message", e.getMessage()));
        }
    }
}
