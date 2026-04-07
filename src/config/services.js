module.exports = {
  AUTH_SERVICE: process.env.AUTH_SERVICE_URL || 'http://localhost:3001',
  PRODUCT_SERVICE: process.env.PRODUCT_SERVICE_URL || 'http://localhost:3002',
  ORDER_SERVICE: process.env.ORDER_SERVICE_URL || 'http://localhost:3003',
};
