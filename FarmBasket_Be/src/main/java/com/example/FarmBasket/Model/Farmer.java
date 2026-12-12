package com.example.FarmBasket.Model;

import com.fasterxml.jackson.annotation.JsonProperty;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Farmer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer farmerid;

    private String farmername;
    private String email;
    private String phone;
    private String farmname;
    private String address;
    private String city;
    private String pincode;

  @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
   private String password;
}