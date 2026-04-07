# ecom-api

API Gateway for the ecom polyrepo app. Proxies requests to downstream microservices.

## Stack
- Node.js + Express
- Axios (HTTP proxy)
- express-rate-limit
- morgan (logging)

## Routes
| Prefix | Proxied To |
|--------|-----------|
| /api/auth/* | ecom-auth-service:3001 |
| /api/products/* | ecom-product-service:3002 |
| /api/cart/* | ecom-order-service:3003 |
| /api/orders/* | ecom-order-service:3003 |

## Setup
```bash
cp .env.example .env
npm install
npm run dev
```

## Services must be running
Make sure all downstream services are running before starting the gateway:
- ecom-auth-service on port 3001
- ecom-product-service on port 3002
- ecom-order-service on port 3003
