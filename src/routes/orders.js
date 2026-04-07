const express = require('express');
const axios = require('axios');
const { ORDER_SERVICE } = require('../config/services');

const router = express.Router();

const proxyRequest = async (req, res, path) => {
  try {
    const response = await axios({
      method: req.method,
      url: `${ORDER_SERVICE}${path}`,
      data: req.body,
      headers: {
        'Content-Type': 'application/json',
        ...(req.headers['authorization'] && { authorization: req.headers['authorization'] }),
      },
    });
    res.status(response.status).json(response.data);
  } catch (err) {
    const status = err.response?.status || 502;
    res.status(status).json(err.response?.data || { message: 'Order service unavailable' });
  }
};

router.get('/cart', (req, res) => proxyRequest(req, res, '/cart'));
router.post('/cart/add', (req, res) => proxyRequest(req, res, '/cart/add'));
router.put('/cart/item/:productId', (req, res) => proxyRequest(req, res, `/cart/item/${req.params.productId}`));
router.delete('/cart/item/:productId', (req, res) => proxyRequest(req, res, `/cart/item/${req.params.productId}`));
router.delete('/cart/clear', (req, res) => proxyRequest(req, res, '/cart/clear'));
router.post('/orders', (req, res) => proxyRequest(req, res, '/orders'));
router.get('/orders', (req, res) => proxyRequest(req, res, '/orders'));
router.get('/orders/:id', (req, res) => proxyRequest(req, res, `/orders/${req.params.id}`));
router.patch('/orders/:id/cancel', (req, res) => proxyRequest(req, res, `/orders/${req.params.id}/cancel`));

module.exports = router;
