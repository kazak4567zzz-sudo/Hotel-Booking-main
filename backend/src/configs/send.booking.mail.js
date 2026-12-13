
const createMailTransport = require('./mail.transport');
const logger = require('../middleware/winston.logger');

/**
 * Send booking status notification email (standalone, does not send HTTP response)
 * @param {Object} user - User object with email, fullName
 * @param {string} bookingStatus - The new booking status ('approved' or 'rejected')
 * @param {Object} room - Room object with room_name
 * @param {string[]} bookingDates - Array of booking date strings
 */
const sendBookingStatusEmail = async (user, bookingStatus, room, bookingDates) => {
  try {
    const transporter = createMailTransport();

    let statusColor, statusText, statusMessage;

    if (bookingStatus === 'approved') {
      statusColor = '#28a745';
      statusText = 'РАСТАЛДЫ ✅';
      statusMessage = 'Нөмір брондауыңыз расталды! Сізді асыға күтеміз.';
    } else if (bookingStatus === 'cancel') {
      statusColor = '#ff9800';
      statusText = 'БАС ТАРТЫЛДЫ ❌';
      statusMessage = 'Нөмір брондауынан бас тартылды. Ақшаны қайтару үшін осы хатқа жауап беріп, төлемді растайтын деректерді (UPI идентификаторы, транзакция нөмірі немесе түбіртек суреті) жіберіңіз. Мәліметтер тексерілгеннен кейін ақшаны қайтару басталады.';
    } else {
      statusColor = '#dc3545';
      statusText = 'ҚАБЫЛДАНБАДЫ ❌';
      statusMessage = 'Өкінішке қарай, нөмір брондауыңыз қабылданбады. Ақшаны қайтару үшін осы хатқа жауап беріп, төлемді растайтын деректерді (UPI идентификаторы, транзакция нөмірі немесе түбіртек суреті) жіберіңіз. Мәліметтер тексерілгеннен кейін ақшаны қайтару басталады.';
    }

    const datesFormatted = bookingDates.map((d) => {
      const dateStr = typeof d === 'string' ? d.split('T')[0] : d;
      return dateStr;
    }).join(', ');

    const mailOptions = {
      from: `"${process.env.APP_NAME || 'Beach Resort'}" <${process.env.SEND_SENDER_MAIL}>`,
      to: user.email,
      subject: `Брондау: ${statusText} — ${room?.room_name || 'Beach Resort'}`,
      html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f9f9f9; border-radius: 12px; overflow: hidden; border: 1px solid #e0e0e0;">
          <div style="background: linear-gradient(135deg, #1a1a2e, #16213e); padding: 30px; text-align: center;">
            <h1 style="color: #fff; margin: 0; font-size: 24px;">🏖️ Beach Resort</h1>
            <p style="color: #a0a0c0; margin: 8px 0 0;">Брондау күйінің өзгеруі</p>
          </div>
          <div style="padding: 30px;">
            <p style="font-size: 16px; color: #333;">Құрметті <strong>${user.fullName || user.userName}</strong>!</p>
            <div style="background: ${statusColor}15; border-left: 4px solid ${statusColor}; padding: 15px 20px; border-radius: 0 8px 8px 0; margin: 20px 0;">
              <p style="font-size: 18px; font-weight: bold; color: ${statusColor}; margin: 0;">
                Брондау: ${statusText}
              </p>
            </div>
            <p style="font-size: 15px; color: #555; line-height: 1.6;">${statusMessage}</p>
            <div style="background: #fff; border: 1px solid #eee; border-radius: 8px; padding: 20px; margin: 20px 0;">
              <h3 style="margin: 0 0 15px; color: #1a1a2e; font-size: 16px;">📋 Брондау мәліметтері</h3>
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 8px 0; color: #888; font-size: 14px;">Нөмір</td>
                  <td style="padding: 8px 0; color: #333; font-size: 14px; font-weight: 600; text-align: right;">${room?.room_name || 'Көрсетілмеген'}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: #888; font-size: 14px; border-top: 1px solid #f0f0f0;">Күндер</td>
                  <td style="padding: 8px 0; color: #333; font-size: 14px; font-weight: 600; text-align: right; border-top: 1px solid #f0f0f0;">${datesFormatted}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: #888; font-size: 14px; border-top: 1px solid #f0f0f0;">Күйі</td>
                  <td style="padding: 8px 0; color: ${statusColor}; font-size: 14px; font-weight: 600; text-align: right; border-top: 1px solid #f0f0f0;">${statusText}</td>
                </tr>
              </table>
            </div>
            <p style="font-size: 13px; color: #999; margin-top: 20px;">Сұрақтарыңыз болса, қолдау қызметіне хабарласыңыз.</p>
          </div>
          <div style="background: #1a1a2e; padding: 15px; text-align: center;">
            <p style="color: #a0a0c0; font-size: 12px; margin: 0;">© ${new Date().getFullYear()} Beach Resort. Барлық құқықтар қорғалған.</p>
          </div>
        </div>
      `
    };

    // LOG TO CONSOLE FOR DEVELOPMENT
    if (process.env.APP_NODE_ENV === 'development') {
      console.log('--- BOOKING EMAIL LOG ---');
      console.log(`To: ${user.email}`);
      console.log(`Subject: Booking ${statusText}`);
      console.log('-------------------------');
    }

    await transporter.sendMail(mailOptions);
    logger.info(`Booking status email sent to ${user.email} (${bookingStatus})`);
  } catch (error) {
    // Log error but don't throw — email failure shouldn't break the status update
    logger.error(`Failed to send booking email to ${user.email}: ${error.message}`);
  }
};

module.exports = sendBookingStatusEmail;
