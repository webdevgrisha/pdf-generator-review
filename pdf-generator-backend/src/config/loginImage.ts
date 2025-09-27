const loginImageConfig = {
  hash: process.env.LOGIN_IMAGE_HASH_HEX ?? '',
  ext: 'jpg',
  mime: 'image/jpeg',
  fieldname: 'report',
  fileSize: 3 * 1024 * 1024, // 3MB
};

export { loginImageConfig };
