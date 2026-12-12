package com.example.FarmBasket.Service;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.UUID;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

@Service
public class ProductImageService {

    private final String uploadDirectory = "uploads/products/";

    public String uploadImage(MultipartFile file) throws IOException {

        if (file == null || file.isEmpty()) {
            throw new RuntimeException("Please select an image");
        }

        String contentType = file.getContentType();

        if (contentType == null
                || !(contentType.equals("image/jpeg")
                || contentType.equals("image/png")
                || contentType.equals("image/webp"))) {

            throw new RuntimeException("Only JPG, PNG and WEBP images allowed");
        }

        if (file.getSize() > 5 * 1024 * 1024) {
            throw new RuntimeException("Image size must be below 5MB");
        }

        Path directory = Paths.get(uploadDirectory);

        Files.createDirectories(directory);

        String originalName = file.getOriginalFilename();

        if (originalName == null || !originalName.contains(".")) {
            throw new RuntimeException("Invalid image file name");
        }

        String extension = originalName.substring(
                originalName.lastIndexOf(".")
        ).toLowerCase();

        String fileName = UUID.randomUUID() + extension;

        Path filePath = directory.resolve(fileName);

        Files.copy(file.getInputStream(), filePath);

        return "/uploads/products/" + fileName;
    }

}
