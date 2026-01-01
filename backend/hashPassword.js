// Node.js에서 bcrypt 설치 필요
// npm install bcrypt

import bcrypt from 'bcrypt';

const plainPassword = 'admin12#';  // 원래 비밀번호
const saltRounds = 10;

bcrypt.hash(plainPassword, saltRounds, (err, hashedPassword) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }
  console.log('해시값:', hashedPassword);
});
