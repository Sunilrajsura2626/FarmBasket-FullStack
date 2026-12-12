package com.example.FarmBasket.Repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.FarmBasket.Model.Order;

@Repository
public interface OrderRepository extends JpaRepository<Order, Integer> {

    
    List<Order> findByFarmerid(Integer farmerid);
    List<Order> findByCustomerid(Integer customerid);
    List<Order> findByStatus(String status);

}