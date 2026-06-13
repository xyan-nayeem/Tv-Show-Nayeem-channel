import CryptoJS from 'crypto-js';

export const generateHash = (data) => {
  const jsonString = JSON.stringify(data);
  return CryptoJS.SHA256(jsonString).toString();
};