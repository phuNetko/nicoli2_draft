import CryptoJS from 'crypto-js'

export const encrypt = (text: string) => {
  const secretKey = import.meta.env.VITE_CRYPTO_SECRET_KEY
  return CryptoJS.AES.encrypt(text, secretKey).toString();
}

export const decrypt = (encodeString: string) => {
  const secretKey = import.meta.env.VITE_CRYPTO_SECRET_KEY
  const bytes  = CryptoJS.AES.decrypt(encodeString, secretKey);
  return bytes.toString(CryptoJS.enc.Utf8);
}
