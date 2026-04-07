const express = require('express');
const axios = require('axios');
const { PRODUCT_SERVICE } = require('../config/services');

const router = express.Router();

const proxyRequest = async (req, res, path) => {
  try {
    const fullUrl = `${PRODUCT_SERVICE}${path}`;
    const response = await axios({
      method: req.method,
      url: fullUrl,
      params: req.query,
      data: req.body,
      headers: {
        'Content-Type': 'application/json',
        ...(req.headers['authorization'] && { authorization: req.headers['authorization'] }),
      },
    });
    res.status(response.status).json(response.data);
  } catch (err) {
    const status = err.response?.status || 502;
    res.status(status).json(err.response?.data || { message: 'Product service unavailable' });
  }
};

router.get('/', (req, res) => proxyRequest(req, res, '/products'));
router.get('/categories', (req, res) => proxyRequest(req, res, '/categories'));
router.get('/:id', (req, res) => proxyRequest(req, res, `/products/${req.params.id}`));
router.post('/', (req, res) => proxyRequest(req, res, '/products'));
router.put('/:id', (req, res) => proxyRequest(req, res, `/products/${req.params.id}`));
router.delete('/:id', (req, res) => proxyRequest(req, res, `/products/${req.params.id}`));
router.post('/categories', (req, res) => proxyRequest(req, res, '/categories'));
router.delete('/categories/:id', (req, res) => proxyRequest(req, res, `/categories/${req.params.id}`));

module.exports = router;
