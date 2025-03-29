const ImageKit = require('imagekit');

var imagekit = new ImageKit({
  publicKey: 'public_DVTxit80+1JUlA1eklASk92RK6o=',
  privateKey: 'private_cxKCsFrqENwXpia7ID82T21wV3Y=',
  urlEndpoint: 'https://ik.imagekit.io/7vcd0agt0',
});

const res = imagekit.getAuthenticationParameters();
console.log('🚀 ~ res:', res);
