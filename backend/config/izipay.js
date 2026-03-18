// backend/config/izipay.js
require('dotenv').config();
const CryptoJS = require('crypto-js');

const izipayConfig = {
  merchantId: process.env.IZIPAY_MERCHANT_ID,
  publicKey: process.env.IZIPAY_PUBLIC_KEY,
  privateKey: process.env.IZIPAY_PRIVATE_KEY,
  apiEndpoint: process.env.IZIPAY_API_ENDPOINT || 'https://api.micuentaweb.pe',
  mode: process.env.IZIPAY_MODE || 'TEST',
  currency: 'PEN', // Soles peruanos
  apiVersion: 'V4.0'
};

// Función para generar firma HMAC-SHA256
const generateSignature = (data) => {
  const password = izipayConfig.privateKey;
  const answer = CryptoJS.HmacSHA256(data, password);
  return answer.toString(CryptoJS.enc.Hex);
};

// Función para crear auth header
const getAuthHeader = () => {
  const username = izipayConfig.merchantId;
  const password = izipayConfig.privateKey;
  const credentials = Buffer.from(`${username}:${password}`).toString('base64');
  return `Basic ${credentials}`;
};

module.exports = {
  izipayConfig,
  generateSignature,
  getAuthHeader
};