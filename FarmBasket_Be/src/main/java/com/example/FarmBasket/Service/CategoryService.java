package com.example.FarmBasket.Service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.FarmBasket.Exception.ResourceNotFoundException;
import com.example.FarmBasket.Model.Category;
import com.example.FarmBasket.Repository.CategoryRepository;
import com.example.FarmBasket.Repository.ProductRepository;

@Service
public class CategoryService {

    @Autowired
    private CategoryRepository categoryRepo;

    @Autowired
    private ProductRepository productRepo;

    // Save Category
    public Category saveCategory(Category c) {
        return categoryRepo.save(c);
    }

    // Get All Categories
    public List<Category> getAllCategory() {
        return categoryRepo.findAll();
    }

    // Get Category By ID
    public Category getCategoryById(Integer id) {
        return categoryRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Category not found with ID: " + id
                ));
    }

    // Search Category By Name
    public List<Category> searchCategoryByName(String name) {

        return categoryRepo.findAll()
                .stream()
                .filter(c -> c.getCategoryname() != null &&
                        c.getCategoryname().toLowerCase()
                                .contains(name.toLowerCase()))
                .collect(Collectors.toList());
    }

    // Check Whether Category Has Products
    public boolean hasProducts(Integer categoryId) {
        return productRepo.existsByCategoryCategoryid(categoryId);
    }

    // Delete Category By ID
    public void deleteCategory(Integer id) {

        Category category = categoryRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Category not found with ID: " + id
                ));

        categoryRepo.delete(category);
    }
}
