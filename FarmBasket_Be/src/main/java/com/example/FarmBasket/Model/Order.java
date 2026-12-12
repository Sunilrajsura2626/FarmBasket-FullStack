package com.example.FarmBasket.Model;

import java.time.LocalDateTime;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "orders")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer orderid;
    private Integer customerid;
    private String customername;
    private String customerphone;
    private Integer farmerid;
    private Integer productid;
    private String productname;
    private Integer quantity;
    private Double unitprice;
    private Double totalamount;
    private String deliveryaddress;
    private String status = "PLACED";
    private LocalDateTime orderdate;

}