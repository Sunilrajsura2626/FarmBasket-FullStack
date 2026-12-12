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

import com.example.FarmBasket.Model.Category;
import com.example.FarmBasket.Service.CategoryService;

@RestController
@RequestMapping("/category")
@CrossOrigin(origins = "*")
public class CategoryController {

    @Autowired
    private CategoryService categoryService;

    // Save Category
    @PostMapping("/save")
    public ResponseEntity<String> saveCategory(
            @RequestBody Category c) {

        categoryService.saveCategory(c);

        return ResponseEntity.ok("Category saved successfully");
    }

    // Get All Categories
    @GetMapping("/getall")
    public ResponseEntity<List<Category>> getAllCategories() {

        return ResponseEntity.ok(
                categoryService.getAllCategory());
    }

    // Get Category By ID
    @GetMapping("/{id}")
    public ResponseEntity<Category> getCategoryById(
            @PathVariable Integer id) {

        Category category = categoryService.getCategoryById(id);

        return ResponseEntity.ok(category);
    }

    // Search Category By Name
    @GetMapping("/search/{name}")
    public ResponseEntity<List<Category>> searchCategoryByName(
            @PathVariable String name) {

        List<Category> categories =
                categoryService.searchCategoryByName(name);

        return ResponseEntity.ok(categories);
    }

    // Update Category
    @PutMapping("/update/{id}")
    public ResponseEntity<String> updateCategory(
            @PathVariable Integer id,
            @RequestBody Category c) {

        Category oldCategory =
                categoryService.getCategoryById(id);

        if (c.getCategoryname() != null
                && !c.getCategoryname().isBlank()) {

            oldCategory.setCategoryname(c.getCategoryname());
        }

        if (c.getDescription() != null
                && !c.getDescription().isBlank()) {

            oldCategory.setDescription(c.getDescription());
        }

        if (c.getImage() != null
                && !c.getImage().isBlank()) {

            oldCategory.setImage(c.getImage());
        }

        categoryService.saveCategory(oldCategory);

        return ResponseEntity.ok("Category updated successfully");
    }

    // Delete Category
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> deleteCategory(
            @PathVariable Integer id) {

        categoryService.getCategoryById(id);

        if (categoryService.hasProducts(id)) {

            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body("Cannot delete category because products are linked to this category. Delete or reassign the products first.");
        }

        categoryService.deleteCategory(id);

        return ResponseEntity.ok("Category deleted successfully");
    }
}
