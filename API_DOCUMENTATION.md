# GOONAB API

REST API dokumentasi lengkap untuk aplikasi GOONAB.

## Base URL

```
http://localhost:5000/api
http://your-domain.com/api
```

## Authentication

Menggunakan JWT (JSON Web Token) di header:

```
Authorization: Bearer <token>
```

Dapatkan token melalui endpoint `/auth/login`.

## Response Format

### Success Response (200)
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "error": "error_details"
}
```

## Status Codes

- `200` - OK
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Server Error

---

## Authentication Endpoints

### Register

```http
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+6281234567890",
  "password": "password123",
  "passwordConfirm": "password123",
  "role": "customer"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Registrasi berhasil",
  "data": {
    "user": { ... },
    "token": "eyJhbGci..."
  }
}
```

### Login

```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Get Current User

```http
GET /auth/me
Authorization: Bearer <token>
```

### Update Profile

```http
PUT /auth/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "John Updated",
  "phone": "+6281234567890",
  "address": {
    "street": "Jalan Merdeka",
    "city": "Nabire",
    "province": "Papua"
  }
}
```

### Verify Phone

```http
POST /auth/verify-phone
Authorization: Bearer <token>
Content-Type: application/json

{
  "phone": "+6281234567890",
  "code": "123456"
}
```

---

## Ride Endpoints

### Request Ride

```http
POST /rides/request
Authorization: Bearer <token>
Content-Type: application/json

{
  "pickupLocation": {
    "address": "Jalan Diponegoro, Nabire",
    "latitude": -3.3644,
    "longitude": 135.4863
  },
  "dropoffLocation": {
    "address": "Bandara, Nabire",
    "latitude": -3.3450,
    "longitude": 135.5100
  },
  "vehicleType": "motorcycle",
  "passengerCount": 1,
  "notes": "Tolong cepat-cepat"
}
```

### Get Available Drivers

```http
GET /rides/available-drivers?latitude=-3.3644&longitude=135.4863&vehicleType=motorcycle
```

### Accept Ride (Driver)

```http
PUT /rides/<rideId>/accept
Authorization: Bearer <token>
```

### Get Ride Details

```http
GET /rides/<rideId>
Authorization: Bearer <token>
```

### Complete Ride

```http
PUT /rides/<rideId>/complete
Authorization: Bearer <token>
Content-Type: application/json

{
  "actualDistance": 5.2,
  "actualDuration": 18,
  "actualPrice": 35000
}
```

### Get User Rides

```http
GET /rides/my-rides?page=1&limit=10&status=completed
Authorization: Bearer <token>
```

### Cancel Ride

```http
PUT /rides/<rideId>/cancel
Authorization: Bearer <token>
Content-Type: application/json

{
  "reason": "Berubah pikiran"
}
```

---

## Food Endpoints

### Get Restaurants

```http
GET /food/restaurants
Authorization: Bearer <token>
```

### Place Food Order

```http
POST /food/order
Authorization: Bearer <token>
Content-Type: application/json

{
  "merchantId": "merchant_id",
  "items": [
    {
      "itemId": "item_id",
      "quantity": 2
    }
  ],
  "deliveryAddress": "Jalan ...",
  "notes": "Tanpa onion"
}
```

### Get Food Orders

```http
GET /food/orders
Authorization: Bearer <token>
```

---

## Shop Endpoints

### Get Products

```http
GET /shop/products
Authorization: Bearer <token>
```

### Place Shop Order

```http
POST /shop/order
Authorization: Bearer <token>
Content-Type: application/json

{
  "merchantId": "merchant_id",
  "items": [
    {
      "itemId": "item_id",
      "quantity": 1
    }
  ],
  "deliveryAddress": "Jalan ..."
}
```

---

## Payment Endpoints

### Process Payment

```http
POST /payments
Authorization: Bearer <token>
Content-Type: application/json

{
  "amount": 35000,
  "currency": "IDR",
  "transactionType": "ride",
  "rideId": "ride_id",
  "paymentMethod": "card"
}
```

### Get Payment Details

```http
GET /payments/<transactionId>
Authorization: Bearer <token>
```

### Get User Transactions

```http
GET /payments/user/transactions
Authorization: Bearer <token>
```

---

## Rating Endpoints

### Create Rating

```http
POST /ratings
Authorization: Bearer <token>
Content-Type: application/json

{
  "revieweeId": "user_id",
  "ratingType": "ride",
  "rideId": "ride_id",
  "rating": 5,
  "review": "Drivernya ramah dan mobil bersih",
  "categories": {
    "cleanliness": 5,
    "communication": 5,
    "driving": 5,
    "punctuality": 4
  }
}
```

### Get User Ratings

```http
GET /ratings/user/<userId>
```

---

## User Endpoints

### Get User Profile

```http
GET /users/<userId>
```

### Update User Profile

```http
PUT /users/<userId>
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Updated Name",
  "profileImage": "url_to_image"
}
```

### Verify Driver

```http
POST /users/<userId>/verify-driver
Authorization: Bearer <token>
Content-Type: application/json

{
  "licenseNumber": "123456",
  "licenseExpiry": "2025-12-31",
  "vehicleType": "motorcycle",
  "vehicleNumber": "DK 1234 AB"
}
```

---

## Error Handling

### 401 Unauthorized

```json
{
  "success": false,
  "message": "Token tidak ditemukan"
}
```

### 400 Bad Request

```json
{
  "success": false,
  "message": "Semua field harus diisi"
}
```

### 500 Server Error

```json
{
  "success": false,
  "message": "Terjadi kesalahan saat memproses request",
  "error": "error_details"
}
```

---

Generated with ❤️ for GOONAB
