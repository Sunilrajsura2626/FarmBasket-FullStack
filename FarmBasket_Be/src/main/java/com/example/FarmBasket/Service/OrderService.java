package com.example.FarmBasket.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.FarmBasket.Exception.ResourceNotFoundException;
import com.example.FarmBasket.Model.Order;
import com.example.FarmBasket.Model.Product;
import com.example.FarmBasket.Repository.OrderRepository;
import com.example.FarmBasket.Repository.ProductRepository;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepo;

    @Autowired
    private ProductRepository productRepo;

    private static final Set<String> ALLOWED_STATUSES = Set.of(
            "PLACED",
            "ACCEPTED",
            "CONFIRMED",
            "PROCESSING",
            "SHIPPED",
            "DELIVERED",
            "CANCELLED"
    );

    // Place New Order
    @Transactional
    public Order placeOrder(Order order) {

        if (order.getProductid() == null) {
            throw new IllegalArgumentException("Product ID is required");
        }

        Product product = productRepo.findById(order.getProductid())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Product not found with ID: " + order.getProductid()
                ));

        if (order.getQuantity() == null || order.getQuantity() <= 0) {
            throw new IllegalArgumentException("Invalid order quantity");
        }

        if (product.getQuantity() == null || product.getQuantity().isBlank()) {
            throw new IllegalArgumentException(
                    "Product quantity is not available");
        }

        int availableStock;

        try {
            availableStock = Integer.parseInt(product.getQuantity());
        } catch (NumberFormatException e) {
            throw new IllegalArgumentException(
                    "Invalid product stock quantity");
        }

        if (availableStock <= 0) {
            throw new IllegalArgumentException("Product is out of stock");
        }

        if (order.getQuantity() > availableStock) {
            throw new IllegalArgumentException(
                    "Insufficient product stock");
        }

        if (order.getCustomerid() == null
                || order.getCustomername() == null
                || order.getCustomername().isBlank()
                || order.getCustomerphone() == null
                || order.getCustomerphone().isBlank()
                || order.getDeliveryaddress() == null
                || order.getDeliveryaddress().isBlank()) {

            throw new IllegalArgumentException(
                    "Customer details are required");
        }

        if (product.getFarmer() == null
                || product.getFarmer().getFarmerid() == null) {
            throw new IllegalArgumentException("Product farmer not found");
        }

        if (product.getPrice() == null || product.getPrice() <= 0) {
            throw new IllegalArgumentException("Invalid product price");
        }

        // Set Order Details
        order.setProductname(product.getProductname());
        order.setFarmerid(product.getFarmer().getFarmerid());
        order.setUnitprice(product.getPrice());

        order.setTotalamount(
                product.getPrice() * order.getQuantity());

        order.setStatus("PLACED");
        order.setOrderdate(LocalDateTime.now());

        // Reduce Product Stock
        int remainingStock = availableStock - order.getQuantity();

        product.setQuantity(String.valueOf(remainingStock));

        productRepo.save(product);

        return orderRepo.save(order);
    }

    // Get All Orders
    public List<Order> getAllOrders() {

        return orderRepo.findAll();
    }

    // Get Order By ID
    public Order getOrderById(Integer orderid) {

        return orderRepo.findById(orderid)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Order not found with ID: " + orderid
                ));
    }

    // Get Orders By Status
    public List<Order> getOrdersByStatus(String status) {

        if (status == null || status.isBlank()) {
            throw new IllegalArgumentException(
                    "Order status is required");
        }

        String searchStatus = status.trim().toUpperCase();

        if (!ALLOWED_STATUSES.contains(searchStatus)) {
            throw new IllegalArgumentException(
                    "Invalid order status: " + status);
        }

        return orderRepo.findAll()
                .stream()
                .filter(order -> order.getStatus() != null &&
                        order.getStatus().equalsIgnoreCase(searchStatus))
                .collect(Collectors.toList());
    }

    // Get Farmer Orders
    public List<Order> getFarmerOrders(Integer farmerid) {

        return orderRepo.findByFarmerid(farmerid);
    }

    // Get Customer Orders
    public List<Order> getCustomerOrders(Integer customerid) {

        return orderRepo.findByCustomerid(customerid);
    }

    // Restore Product Stock
    private void restoreProductStock(Order order) {

        Product product = productRepo.findById(order.getProductid())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Product not found with ID: " + order.getProductid()
                ));

        int currentStock;

        try {
            currentStock = Integer.parseInt(product.getQuantity());
        } catch (Exception e) {
            throw new IllegalArgumentException(
                    "Invalid product stock quantity");
        }

        int restoredStock = currentStock + order.getQuantity();

        product.setQuantity(String.valueOf(restoredStock));

        productRepo.save(product);
    }

    // Update Order Status
    @Transactional
    public Order updateOrderStatus(Integer orderid, String status) {

        Order order = getOrderById(orderid);

        if ("CANCELLED".equalsIgnoreCase(order.getStatus())) {
            throw new IllegalArgumentException(
                    "Cancelled orders cannot be updated");
        }

        if (status == null || status.isBlank()) {
            throw new IllegalArgumentException(
                    "Order status is required");
        }

        String updatedStatus = status.trim().toUpperCase();

        if (!ALLOWED_STATUSES.contains(updatedStatus)) {
            throw new IllegalArgumentException(
                    "Invalid order status: " + status);
        }

        // Restore stock when order is cancelled
        if ("CANCELLED".equals(updatedStatus)) {
            restoreProductStock(order);
        }

        order.setStatus(updatedStatus);

        return orderRepo.save(order);
    }

    // Customer Cancel Order
    @Transactional
    public Order cancelCustomerOrder(
            Integer orderid,
            Integer customerid) {

        Order order = getOrderById(orderid);

        // Check Customer Ownership
        if (customerid == null ||
                !customerid.equals(order.getCustomerid())) {

            throw new IllegalArgumentException(
                    "You are not allowed to cancel this order");
        }

        if (!"PLACED".equalsIgnoreCase(order.getStatus())) {
            throw new IllegalArgumentException(
                    "Only PLACED orders can be cancelled");
        }

        // Restore Product Stock
        restoreProductStock(order);

        order.setStatus("CANCELLED");

        return orderRepo.save(order);
    }

    // Admin Cancel Order
    @Transactional
    public Order adminCancelOrder(Integer orderid) {

        Order order = getOrderById(orderid);

        if ("CANCELLED".equalsIgnoreCase(order.getStatus())) {
            throw new IllegalArgumentException(
                    "Order is already cancelled");
        }

        if ("DELIVERED".equalsIgnoreCase(order.getStatus())) {
            throw new IllegalArgumentException(
                    "Delivered orders cannot be cancelled");
        }

        // Restore Product Stock
        restoreProductStock(order);

        order.setStatus("CANCELLED");

        return orderRepo.save(order);
    }
}