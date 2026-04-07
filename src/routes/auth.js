const express = require('express');
const axios = require('axios');
const { AUTH_SERVICE } = require('../config/services');

const router = express.Router();

const proxyRequest = async (req, res, path) => {
  try {
    const url = `${AUTH_SERVICE}${path}`;
    const response = await axios({
      method: req.method,
      url,
      data: req.body,
      headers: {
        'Content-Type': 'application/json',
        ...(req.headers['authorization'] && { authorization: req.headers['authorization'] }),
      },
    });
    res.status(response.status).json(response.data);
  } catch (err) {
    const status = err.response?.status || 502;
    res.status(status).json(err.response?.data || { message: 'Auth service unavailable' });
  }
};

router.post('/register', (req, res) => proxyRequest(req, res, '/auth/register'));
router.post('/login', (req, res) => proxyRequest(req, res, '/auth/login'));
router.post('/refresh', (req, res) => proxyRequest(req, res, '/auth/refresh'));
router.post('/logout', (req, res) => proxyRequest(req, res, '/auth/logout'));
router.get('/me', (req, res) => proxyRequest(req, res, '/auth/me'));

module.exports = router;
