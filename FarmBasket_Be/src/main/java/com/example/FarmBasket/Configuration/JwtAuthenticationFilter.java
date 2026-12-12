package com.example.FarmBasket.Configuration;

import java.io.IOException;
import java.util.Collections;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import com.example.FarmBasket.Service.JwtService;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    @Autowired
    private JwtService jwtService;

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain)
            throws ServletException, IOException {

        String authHeader = request.getHeader("Authorization");

        // Check Authorization Header
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {

            filterChain.doFilter(request, response);
            return;
        }

        String token = authHeader.substring(7);

        try {

            // Extract Email
            String email = jwtService.extractEmail(token);

            if (email != null &&
                !email.isEmpty() &&
                SecurityContextHolder.getContext().getAuthentication() == null &&
                jwtService.isTokenValid(token, email)) {

                // Extract Role
                String role = jwtService.extractRole(token);

                if (role != null && !role.isEmpty()) {

                    role = role.trim().toUpperCase();

                    // Avoid ROLE_ROLE_ADMIN
                    if (role.startsWith("ROLE_")) {
                        role = role.substring(5);
                    }

                    // Debug Information
                    System.out.println("JWT EMAIL: " + email);
                    System.out.println("JWT ROLE: " + role);

                    // Set Authentication
                    UsernamePasswordAuthenticationToken authentication =
                        new UsernamePasswordAuthenticationToken(
                            email,
                            null,
                            Collections.singletonList(
                                new SimpleGrantedAuthority("ROLE_" + role)
                            )
                        );

                    authentication.setDetails(
                        new WebAuthenticationDetailsSource()
                            .buildDetails(request)
                    );

                    SecurityContextHolder.getContext()
                        .setAuthentication(authentication);
                }
            }

        } catch (Exception e) {

            SecurityContextHolder.clearContext();

            System.out.println(
                "JWT Authentication Error: " + e.getMessage()
            );
        }

        filterChain.doFilter(request, response);
    }
}