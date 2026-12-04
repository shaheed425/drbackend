import nodemailer from 'nodemailer';

const isSmtpConfigured = Boolean(
  process.env.SMTP_HOST &&
  process.env.SMTP_PORT &&
  process.env.SMTP_USER &&
  process.env.SMTP_PASS
);

let transporter = null;

if (isSmtpConfigured) {
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT, 10),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
  console.log('[Email] SMTP transporter configured');
} else {
  console.log('[Email] SMTP not configured; enquiry notifications will be logged to console and stored safely in DB');
}

export const sendEnquiryNotification = async (enquiryData, recipientEmail = process.env.ADMIN_NOTIFY_EMAIL || 'admin@strideortho.com') => {
  const mailSubject = `[STRIDE Enquiry] New Consultation Request from ${enquiryData.fullName}`;
  const mailHtml = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
      <h2 style="color: #103C69; border-bottom: 2px solid #168E99; padding-bottom: 10px;">New Consultation Request — STRIDE</h2>
      <p style="font-size: 16px; color: #172B43;">A prospective patient has requested a consultation with Dr. George Joseph:</p>
      
      <table style="width: 100%; border-collapse: collapse; margin-top: 15px;">
        <tr>
          <td style="padding: 8px; font-weight: bold; color: #64748B; width: 35%;">Patient Name:</td>
          <td style="padding: 8px; color: #172B43; font-weight: 600;">${enquiryData.fullName}</td>
        </tr>
        <tr style="background-color: #F7FAFC;">
          <td style="padding: 8px; font-weight: bold; color: #64748B;">Phone Number:</td>
          <td style="padding: 8px; color: #172B43;"><a href="tel:${enquiryData.phone}" style="color: #168E99; text-decoration: none;">${enquiryData.phone}</a></td>
        </tr>
        <tr>
          <td style="padding: 8px; font-weight: bold; color: #64748B;">Email:</td>
          <td style="padding: 8px; color: #172B43;">${enquiryData.email || 'Not provided'}</td>
        </tr>
        <tr style="background-color: #F7FAFC;">
          <td style="padding: 8px; font-weight: bold; color: #64748B;">Preferred Location:</td>
          <td style="padding: 8px; color: #172B43;">${enquiryData.preferredLocation}</td>
        </tr>
        <tr>
          <td style="padding: 8px; font-weight: bold; color: #64748B;">Preferred Date:</td>
          <td style="padding: 8px; color: #172B43;">${enquiryData.preferredDate}</td>
        </tr>
        <tr style="background-color: #F7FAFC;">
          <td style="padding: 8px; font-weight: bold; color: #64748B;">Preferred Time:</td>
          <td style="padding: 8px; color: #172B43;">${enquiryData.preferredTime}</td>
        </tr>
        <tr>
          <td style="padding: 8px; font-weight: bold; color: #64748B; vertical-align: top;">Message / Notes:</td>
          <td style="padding: 8px; color: #172B43;">${enquiryData.message || 'No additional message.'}</td>
        </tr>
      </table>

      <div style="margin-top: 25px; padding: 12px; background: #E8F6F7; border-radius: 6px; font-size: 13px; color: #11717A;">
        <strong>Quick Note:</strong> This is an enquiry submission, not a confirmed appointment. Please review in the STRIDE Admin Dashboard to update status and contact the patient.
      </div>

      <div style="margin-top: 20px; font-size: 12px; color: #94A3B8; text-align: center;">
        STRIDE — Dr. George Joseph | Orthopaedics & Sports Surgery
      </div>
    </div>
  `;

  if (transporter) {
    try {
      await transporter.sendMail({
        from: `"${process.env.SMTP_FROM_NAME || 'STRIDE Consultation'}" <${process.env.SMTP_FROM_EMAIL || process.env.SMTP_USER}>`,
        to: recipientEmail,
        subject: mailSubject,
        html: mailHtml,
      });
      console.log(`[Email] Consultation notification dispatched to ${recipientEmail}`);
      return { success: true };
    } catch (err) {
      console.error('[Email] Failed to send email notification:', err.message);
      // Do not throw: enquiry is safely in MongoDB
      return { success: false, error: err.message };
    }
  } else {
    console.log(`[Email Mock Dispatch] Notification for enquiry from ${enquiryData.fullName} (${enquiryData.phone}) logged successfully.`);
    return { success: true, simulated: true };
  }
};

