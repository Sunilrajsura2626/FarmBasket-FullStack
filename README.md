# 🌾 FarmBasket – Full Stack E-Commerce Platform

### Connecting Farmers Directly with Customers

FarmBasket is a full-stack web-based e-commerce platform designed to connect farmers directly with customers. It allows farmers to sell their agricultural products online and enables customers to browse, purchase, and order fresh products directly from farmers.

The platform provides separate modules for Customers, Farmers, and Administrators with secure authentication and role-based access.

---

## 🚀 Project Overview

FarmBasket aims to simplify the agricultural supply chain by reducing intermediaries between farmers and customers.

Farmers can manage their products and orders, customers can purchase agricultural products online, and administrators can manage the overall platform.

---

## 🛠️ Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Axios
- React Router DOM

### Backend
- Java
- Spring Boot
- Spring Data JPA
- Spring Security
- JWT Authentication
- Maven
- REST APIs

### Database
- MySQL

### Development Tools
- Visual Studio Code
- Spring Tool Suite
- MySQL Workbench
- Postman
- Git & GitHub

---

## ✨ Key Features

### 👤 Customer Module
- Customer Registration and Login
- Secure Authentication
- Browse Agricultural Products
- Search and Filter Products
- View Product Details
- Add Products to Cart
- Place Orders
- View Order History
- Manage Customer Profile

### 👨‍🌾 Farmer Module
- Farmer Registration and Login
- Farmer Dashboard
- Add New Products
- Upload Product Images
- Update and Manage Products
- View Customer Orders
- Manage Order Status
- Track Product Details

### 🛡️ Admin Module
- Admin Login
- Admin Dashboard
- Manage Customers
- Manage Farmers
- Manage Products
- Manage Categories
- Manage Orders
- Monitor Platform Activities

---

## 🏗️ Project Structure

```text
FarmBasket/
│
├── FarmBasket_Be/
│   ├── src/main/java/com/example/FarmBasket/
│   │   ├── Configuration/
│   │   ├── Controller/
│   │   ├── Exception/
│   │   ├── Model/
│   │   ├── Repository/
│   │   └── Service/
│   │
│   ├── src/main/resources/
│   │   └── application.properties
│   │
│   └── pom.xml
│
├── FormBasket-fe/
│   ├── public/
│   ├── src/
│   │   ├── Components/
│   │   ├── Context/
│   │   ├── Data/
│   │   ├── Hooks/
│   │   ├── Pages/
│   │   ├── Service/
│   │   └── Utils/
│   │
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/USERNAME/FarmBasket-FullStack.git
```

### 2. Frontend Setup

Navigate to the frontend directory:

```bash
cd FormBasket-fe
```

Install dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

Frontend will run at:

```text
http://localhost:5173
```

### 3. Backend Setup

Navigate to the backend directory:

```bash
cd FarmBasket_Be
```

Run the Spring Boot application:

```bash
mvn spring-boot:run
```

Backend will run at:

```text
http://localhost:8080
```

### 4. Database Configuration

Create a MySQL database:

```sql
CREATE DATABASE FarmBasket;
```

Configure your MySQL username, password, and database connection in the backend application configuration.

Never upload actual database passwords or secret keys to GitHub.

---

## 🔐 Security Features

- JWT-based Authentication
- Password Encryption using BCrypt
- Role-Based Access Control
- Secure REST API Endpoints
- Spring Security Configuration

---

## 🔄 Application Workflow

1. Farmers register and log in to the platform.
2. Farmers add agricultural products with images and prices.
3. Customers register and browse available products.
4. Customers add products to their cart.
5. Customers place orders.
6. Farmers view and manage customer orders.
7. Administrators manage customers, farmers, products, categories, and orders.

---

## 🎯 Project Objective

The main objective of FarmBasket is to provide a digital marketplace that connects farmers and customers directly, supports online agricultural product sales, and improves accessibility to fresh farm products.

---

## 🔮 Future Enhancements

- Online Payment Gateway Integration
- Email and SMS Notifications
- Live Order Tracking
- Product Rating and Reviews
- Farmer Analytics Dashboard
- Cloud Image Storage
- Deployment to Cloud Platforms

---

## 👨‍💻 Developer

**Project Name:** FarmBasket

**Project Type:** Full Stack Web Application

**Frontend:** React.js

**Backend:** Java Spring Boot

**Database:** MySQL

---

## 📄 License

This project is developed for educational and learning purposes. 
