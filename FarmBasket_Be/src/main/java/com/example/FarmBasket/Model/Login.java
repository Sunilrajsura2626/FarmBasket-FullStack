package com.example.FarmBasket.Model;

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
public class Login {
    @Id 
    @GeneratedValue (strategy=GenerationType.IDENTITY)
    private Integer loginid;
    private String email;
    private String password;
    

}
