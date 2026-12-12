package com.example.FarmBasket.Service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.FarmBasket.Model.User;
import com.example.FarmBasket.Repository.UserRepository;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepo;

    // Save User
    public User saveUser(User u) {
        return userRepo.save(u);
    }

    // Get All Users
    public List<User> getAllUser() {
        return userRepo.findAll();
    }

    // Get User By ID
    public User getUserById(Integer id) {
        return userRepo.findById(id).orElse(null);
    }

    // Get Users By Role
    public List<User> getUsersByRole(String role) {

        return userRepo.findAll()
                .stream()
                .filter(user -> user.getRole() != null
                        && user.getRole().equalsIgnoreCase(role))
                .collect(Collectors.toList());
    }

    // Delete User
    public void deleteUser(Integer id) {
        userRepo.deleteById(id);
    }
}