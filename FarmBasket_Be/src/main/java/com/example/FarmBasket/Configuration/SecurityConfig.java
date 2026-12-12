package com.example.FarmBasket.Configuration;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Autowired
    private JwtAuthenticationFilter jwtAuthenticationFilter;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

        http
            .csrf(csrf -> csrf.disable())

            .authorizeHttpRequests(auth -> auth

                // Public APIs
                .requestMatchers(
                    "/user/signup",
                    "/user/farmer/signup",
                    "/user/login",
                    "/user/admin/create",
                    "/farmer/save",
                    "/farmer/login"
                ).permitAll()

                // Public GET APIs
                .requestMatchers(HttpMethod.GET,
                    "/product/all",
                    "/product/*",
                    "/product/category/**",
                    "/category/**",
                    "/product-image/**",
                    "/uploads/**"
                ).permitAll()

                // Allow OPTIONS requests
                .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()

                // Admin GET APIs
                .requestMatchers(HttpMethod.GET,
                    "/user/getall",
                    "/farmer/getall",
                    "/order/all"
                ).hasRole("ADMIN")

                // Admin APIs
                .requestMatchers(
                    "/user/role/**",
                    "/user/delete/**",
                    "/farmer/delete/**",
                    "/order/admin/**",
                    "/product/admin/**",
                    "/category/save",
                    "/category/update/**",
                    "/category/delete/**"
                ).hasRole("ADMIN")

                // Farmer APIs
                .requestMatchers(
                    "/product/save/**",
                    "/product/farmer/**",
                    "/product/update/**",
                    "/product/delete/**",
                    "/order/farmer/**",
                    "/order/update-status/**",
                    "/product-image/upload",
                    "/product-image/update/**",
                    "/farmer/update/**"
                ).hasRole("FARMER")

                // Customer APIs
                .requestMatchers(
                    "/order/place",
                    "/order/customer/**",
                    "/order/cancel/**"
                ).hasRole("CUSTOMER")

                // All remaining APIs require authentication
                .anyRequest().authenticated()
            )

            // Stateless JWT Authentication
            .sessionManagement(session ->
                session.sessionCreationPolicy(SessionCreationPolicy.STATELESS)
            )

            // JWT Authentication Filter
            .addFilterBefore(
                jwtAuthenticationFilter,
                UsernamePasswordAuthenticationFilter.class
            );

        return http.build();
    }

    // Password Encoder
    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}