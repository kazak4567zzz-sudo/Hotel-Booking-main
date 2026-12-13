const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const nodemailer = require('nodemailer');

module.exports = () => {
  // Development mail stays on this computer until SMTP is configured.
  if (process.env.EMAIL_MODE === 'log' && process.env.APP_NODE_ENV !== 'production') {
    const transport = nodemailer.createTransport({ jsonTransport: true });
    return {
      async sendMail(options) {
        const result = await transport.sendMail(options);
        const directory = path.resolve(__dirname, '../../../.local/mail');
        fs.mkdirSync(directory, { recursive: true });
        const filename = `${Date.now()}-${crypto.randomBytes(4).toString('hex')}.json`;
        fs.writeFileSync(path.join(directory, filename), result.message);
        console.log(`Local email saved: .local/mail/${filename}`);
        return result;
      }
    };
  }

  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: Number(process.env.EMAIL_PORT || 587),
    secure: Number(process.env.EMAIL_PORT) === 465,
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS }
  });
};
