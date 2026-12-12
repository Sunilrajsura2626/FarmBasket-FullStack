package com.example.FarmBasket.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.FarmBasket.Model.Order;
import com.example.FarmBasket.Service.OrderService;

@RestController
@RequestMapping("/order")
@CrossOrigin(origins = "*")
public class OrderController {

    @Autowired
    private OrderService orderService;

    // Place Order
    @PostMapping("/place")
    public ResponseEntity<Order> placeOrder(@RequestBody Order order) {

        Order savedOrder = orderService.placeOrder(order);

        return ResponseEntity.ok(savedOrder);
    }

    // Get All Orders
    @GetMapping("/all")
    public ResponseEntity<List<Order>> getAllOrders() {

        return ResponseEntity.ok(orderService.getAllOrders());
    }

    // Get Order By ID
    @GetMapping("/admin/{orderid}")
    public ResponseEntity<Order> getOrderById(
            @PathVariable Integer orderid) {

        return ResponseEntity.ok(
                orderService.getOrderById(orderid));
    }

    // Get Orders By Status
    @GetMapping("/admin/status/{status}")
    public ResponseEntity<List<Order>> getOrdersByStatus(
            @PathVariable String status) {

        return ResponseEntity.ok(
                orderService.getOrdersByStatus(status));
    }

    // Get Farmer Orders
    @GetMapping("/farmer/{farmerid}")
    public ResponseEntity<List<Order>> getFarmerOrders(
            @PathVariable Integer farmerid) {

        return ResponseEntity.ok(
                orderService.getFarmerOrders(farmerid));
    }

    // Get Customer Orders
    @GetMapping("/customer/{customerid}")
    public ResponseEntity<List<Order>> getCustomerOrders(
            @PathVariable Integer customerid) {

        return ResponseEntity.ok(
                orderService.getCustomerOrders(customerid));
    }

    // Update Order Status
    @PutMapping("/update-status/{orderid}")
    public ResponseEntity<Order> updateOrderStatus(
            @PathVariable Integer orderid,
            @RequestParam String status) {

        Order updatedOrder = orderService.updateOrderStatus(
                orderid, status);

        return ResponseEntity.ok(updatedOrder);
    }

    // Admin Update Order Status
    @PutMapping("/admin/update-status/{orderid}")
    public ResponseEntity<Order> adminUpdateOrderStatus(
            @PathVariable Integer orderid,
            @RequestParam String status) {

        Order updatedOrder = orderService.updateOrderStatus(
                orderid, status);

        return ResponseEntity.ok(updatedOrder);
    }

    // Customer Cancel Order
    @PutMapping("/cancel/{orderid}/{customerid}")
    public ResponseEntity<Order> cancelOrder(
            @PathVariable Integer orderid,
            @PathVariable Integer customerid) {

        Order cancelledOrder = orderService.cancelCustomerOrder(
                orderid, customerid);

        return ResponseEntity.ok(cancelledOrder);
    }

    // Admin Cancel Order
    @PutMapping("/admin/cancel/{orderid}")
    public ResponseEntity<Order> adminCancelOrder(
            @PathVariable Integer orderid) {

        Order cancelledOrder =
                orderService.adminCancelOrder(orderid);

        return ResponseEntity.ok(cancelledOrder);
    }
}
