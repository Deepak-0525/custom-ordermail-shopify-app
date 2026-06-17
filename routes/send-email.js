// const nodemailer = require('nodemailer');

// // Create email transporter
// const createTransporter = () => {
//   const isGmail = process.env.EMAIL_USER && process.env.EMAIL_USER.includes('gmail.com');
  
//   if (isGmail) {
//     return nodemailer.createTransport({
//       service: 'gmail',
//       auth: {
//         user: process.env.EMAIL_USER,
//         pass: process.env.EMAIL_PASSWORD
//       }
//     });
//   }
  
//   // Generic SMTP (for Outlook, Yahoo, etc.)
//   return nodemailer.createTransport({
//     host: process.env.SMTP_HOST || 'smtp.gmail.com',
//     port: parseInt(process.env.SMTP_PORT) || 587,
//     secure: process.env.SMTP_SECURE === 'true' || false,
//     auth: {
//       user: process.env.EMAIL_USER,
//       pass: process.env.EMAIL_PASSWORD
//     }
//   });
// };

// // Plain text email body
// const formatEmailBody = (data) => {
//   return `
// 📋 NEW CUSTOM ORDER REQUEST
// ================================

// 🏷️ Product Information:
//    Product: ${data.productName || 'Not specified'}
//    Variant: ${data.productVariant || 'Default'}
//    URL: ${data.productUrl || 'N/A'}

// 👤 Customer Details:
//    Name: ${data.fullName || 'Not provided'}
//    Email: ${data.email || 'Not provided'}
//    Phone: ${data.phone || 'Not provided'}
//    Address: ${data.address || 'Not provided'}

// 📝 Specifications/Requirements:
//    ${data.specifications || 'Not specified'}

// ================================
// ⏰ Received: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
// 📧 Reply to: ${data.email || 'N/A'}

// ---
// This is an automated message from your Shopify store.
// Please contact the customer within 24 hours to finalize the order.
//   `;
// };

// // HTML email template
// const getHtmlTemplate = (data) => {
//   return `
// <!DOCTYPE html>
// <html>
// <head>
//   <meta charset="UTF-8">
//   <meta name="viewport" content="width=device-width, initial-scale=1.0">
//   <title>New Custom Order Request</title>
//   <style>
//     * { margin: 0; padding: 0; box-sizing: border-box; }
//     body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; background: #f6f6f6; padding: 20px; }
//     .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
//     .header { background: #1a1a1a; padding: 25px 30px; text-align: center; }
//     .header h1 { color: #ffffff; font-size: 22px; font-weight: 700; margin: 0; }
//     .header p { color: #aaaaaa; font-size: 14px; margin: 5px 0 0 0; }
//     .content { padding: 25px 30px; }
//     .section { margin-bottom: 25px; border: 1px solid #eaeaea; border-radius: 8px; padding: 20px; }
//     .section-title { font-size: 16px; font-weight: 700; color: #1a1a1a; margin-bottom: 15px; padding-bottom: 10px; border-bottom: 2px solid #f0f0f0; }
//     .field { display: flex; padding: 6px 0; font-size: 14px; }
//     .field-label { font-weight: 600; color: #555; width: 130px; flex-shrink: 0; }
//     .field-value { color: #1a1a1a; word-break: break-word; }
//     .field-value a { color: #0066cc; text-decoration: none; }
//     .field-value a:hover { text-decoration: underline; }
//     .specs-box { background: #f8f9fa; padding: 15px; border-radius: 6px; margin-top: 5px; white-space: pre-wrap; font-size: 14px; color: #333; }
//     .footer { background: #f8f9fa; padding: 20px 30px; text-align: center; font-size: 13px; color: #888; border-top: 1px solid #eaeaea; }
//     .badge { display: inline-block; background: #28a745; color: #fff; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: 600; }
//     .reply-btn { display: inline-block; background: #1a1a1a; color: #fff; padding: 10px 25px; border-radius: 6px; text-decoration: none; font-weight: 600; margin-top: 10px; }
//     .reply-btn:hover { background: #333; }
//     @media (max-width: 480px) {
//       .field { flex-direction: column; }
//       .field-label { width: 100%; margin-bottom: 2px; }
//       .content { padding: 15px; }
//       .header { padding: 20px; }
//     }
//   </style>
// </head>
// <body>
//   <div class="container">
//     <div class="header">
//       <h1>🛠️ New Custom Order Request</h1>
//       <p>From your Shopify Store</p>
//     </div>
    
//     <div class="content">
//       <!-- Product Section -->
//       <div class="section">
//         <div class="section-title">📦 Product Information</div>
//         <div class="field">
//           <span class="field-label">Product:</span>
//           <span class="field-value"><strong>${data.productName || 'Not specified'}</strong></span>
//         </div>
//         <div class="field">
//           <span class="field-label">Variant:</span>
//           <span class="field-value">${data.productVariant || 'Default'}</span>
//         </div>
//         <div class="field">
//           <span class="field-label">URL:</span>
//           <span class="field-value"><a href="${data.productUrl}" target="_blank">${data.productUrl || 'N/A'}</a></span>
//         </div>
//       </div>

//       <!-- Customer Section -->
//       <div class="section">
//         <div class="section-title">👤 Customer Details</div>
//         <div class="field">
//           <span class="field-label">Name:</span>
//           <span class="field-value"><strong>${data.fullName || 'Not provided'}</strong></span>
//         </div>
//         <div class="field">
//           <span class="field-label">Email:</span>
//           <span class="field-value"><a href="mailto:${data.email}">${data.email || 'Not provided'}</a></span>
//         </div>
//         <div class="field">
//           <span class="field-label">Phone:</span>
//           <span class="field-value"><a href="tel:${data.phone}">${data.phone || 'Not provided'}</a></span>
//         </div>
//         <div class="field">
//           <span class="field-label">Address:</span>
//           <span class="field-value">${data.address || 'Not provided'}</span>
//         </div>
//       </div>

//       <!-- Specifications Section -->
//       <div class="section">
//         <div class="section-title">📝 Specifications / Requirements</div>
//         <div class="specs-box">${data.specifications || 'Not specified'}</div>
//       </div>

//       <!-- Action Section -->
//       <div style="background: #e8f5e9; border-radius: 8px; padding: 20px; text-align: center;">
//         <span class="badge">⏰ Action Required</span>
//         <p style="margin-top: 10px; font-size: 15px; color: #333;">
//           Contact customer within <strong>24 hours</strong> to finalize the order.
//         </p>
//         <a href="mailto:${data.email}?subject=Re: Custom Order Request - ${data.productName}" class="reply-btn">
//           📧 Reply to Customer
//         </a>
//         <p style="margin-top: 15px; font-size: 12px; color: #888;">
//           ⏰ Received: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
//         </p>
//       </div>
//     </div>

//     <div class="footer">
//       <p>This is an automated message from Twenty2Yards.</p>
//       <p>Reply to this email to contact the customer directly.</p>
//     </div>
//   </div>
// </body>
// </html>
//   `;
// };

// // Main route handler
// module.exports = async (req, res) => {
//   try {
//     const {
//       fullName,
//       email,
//       phone,
//       address,
//       specifications,
//       productName,
//       productUrl,
//       productVariant
//     } = req.body;

//     console.log('📨 New custom order request from:', fullName);
//     console.log('📧 Customer email:', email);
//     console.log('📦 Product:', productName);

//     // Validate required fields
//     const requiredFields = [
//       { field: fullName, name: 'Full Name' },
//       { field: email, name: 'Email Address' },
//       { field: phone, name: 'Phone Number' },
//       { field: specifications, name: 'Specifications' }
//     ];

//     for (const { field, name } of requiredFields) {
//       if (!field || field.trim() === '') {
//         return res.status(400).json({
//           success: false,
//           message: `Please fill in the "${name}" field.`
//         });
//       }
//     }

//     // Validate email format
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     if (!emailRegex.test(email)) {
//       return res.status(400).json({
//         success: false,
//         message: 'Please enter a valid email address.'
//       });
//     }

//     // Prepare email data
//     const emailData = {
//       fullName: fullName.trim(),
//       email: email.trim(),
//       phone: phone.trim(),
//       address: address ? address.trim() : 'Not provided',
//       specifications: specifications.trim(),
//       productName: productName || 'Not specified',
//       productUrl: productUrl || 'Not specified',
//       productVariant: productVariant || 'Default'
//     };

//     // Create transporter
//     const transporter = createTransporter();

//     // Verify connection
//     try {
//       await transporter.verify();
//       console.log('✅ Email transporter verified');
//     } catch (verifyError) {
//       console.error('❌ Email transporter verification failed:', verifyError.message);
//       return res.status(500).json({
//         success: false,
//         message: 'Email service configuration error. Please check your settings.'
//       });
//     }

//     // Recipient email
//     const recipientEmail = process.env.RECIPIENT_EMAIL || 'demotn26@gmail.com';
//     const shopName = process.env.SHOP_NAME || 'Twenty2Yards';

//     // Send main email
//     const mailOptions = {
//       from: `"${shopName}" <${process.env.EMAIL_USER}>`,
//       to: recipientEmail,
//       replyTo: email,
//       subject: `New Custom Order from ${fullName} (${productName || 'Product'})`,
//       text: formatEmailBody(emailData),
//       html: getHtmlTemplate(emailData)
//     };

//     console.log('📧 Sending to:', recipientEmail);
//     const info = await transporter.sendMail(mailOptions);
//     console.log('✅ Email sent! Message ID:', info.messageId);

//     // Send confirmation email to customer
//     try {
//       const customerMailOptions = {
//         from: `"${shopName}" <${process.env.EMAIL_USER}>`,
//         to: email,
//         subject: `Thank You for Your Custom Order - ${shopName}`,
//         html: `
//           <div style="font-family: Arial, sans-serif; max-width: 500px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
//             <h2 style="color: #1a1a1a;">Thank You! 🎉</h2>
//             <p>Hi <strong>${fullName}</strong>,</p>
//             <p>We have received your custom order request for:</p>
//             <div style="background: #f5f5f5; padding: 15px; border-radius: 8px; margin: 15px 0;">
//               <p><strong>Product:</strong> ${productName || 'Not specified'}</p>
//               <p><strong>Specifications:</strong></p>
//               <p style="white-space: pre-wrap;">${specifications}</p>
//             </div>
//             <p>Our team will contact you within <strong>24 hours</strong> to discuss your requirements and finalize the order.</p>
//             <p style="margin-top: 20px; color: #666; font-size: 14px;">
//               If you have any questions, please reply to this email.
//             </p>
//             <hr style="border: none; border-top: 1px solid #eee;">
//             <p style="color: #999; font-size: 12px;">© ${shopName} • All rights reserved</p>
//           </div>
//         `
//       };

//       await transporter.sendMail(customerMailOptions);
//       console.log('✅ Customer confirmation email sent');
//     } catch (customerError) {
//       console.warn('⚠️ Customer email failed (continuing):', customerError.message);
//     }

//     // Return success
//     res.status(200).json({
//       success: true,
//       message: 'Your custom order request has been sent successfully! We will contact you within 24 hours.',
//       data: {
//         to: recipientEmail,
//         subject: mailOptions.subject,
//         messageId: info.messageId
//       }
//     });

//   } catch (error) {
//     console.error('❌ Error sending email:', error);
    
//     res.status(500).json({
//       success: false,
//       message: 'Failed to send custom order request. Please try again or email us directly.'
//     });
//   }
// };


const nodemailer = require('nodemailer');

// Create email transporter
const createTransporter = () => {
  const isGmail = process.env.EMAIL_USER && process.env.EMAIL_USER.includes('gmail.com');
  
  if (isGmail) {
    return nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD
      }
    });
  }
  
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === 'true' || false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD
    }
  });
};

// Plain text email body
const formatEmailBody = (data) => {
  return `
📋 NEW CUSTOM ORDER REQUEST
================================

🏷️ Product Information:
   Product: ${data.productName || 'Not specified'}
   Variant: ${data.productVariant || 'Default'}
   URL: ${data.productUrl || 'N/A'}

👤 Customer Details:
   Name: ${data.fullName || 'Not provided'}
   Email: ${data.email || 'Not provided'}
   Phone: ${data.phone || 'Not provided'}
   Address: ${data.address || 'Not provided'}

📝 Specifications/Requirements:
   ${data.specifications || 'Not specified'}

================================
⏰ Received: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
📧 Reply to: ${data.email || 'N/A'}

---
This is an automated message from your Shopify store.
Please contact the customer within 24 hours to finalize the order.
  `;
};

// HTML email template
const getHtmlTemplate = (data) => {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Custom Order Request</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; background: #f6f6f6; padding: 20px; }
    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
    .header { background: #1a1a1a; padding: 25px 30px; text-align: center; }
    .header h1 { color: #ffffff; font-size: 22px; font-weight: 700; margin: 0; }
    .header p { color: #aaaaaa; font-size: 14px; margin: 5px 0 0 0; }
    .content { padding: 25px 30px; }
    .section { margin-bottom: 25px; border: 1px solid #eaeaea; border-radius: 8px; padding: 20px; }
    .section-title { font-size: 16px; font-weight: 700; color: #1a1a1a; margin-bottom: 15px; padding-bottom: 10px; border-bottom: 2px solid #f0f0f0; }
    .field { display: flex; padding: 6px 0; font-size: 14px; }
    .field-label { font-weight: 600; color: #555; width: 130px; flex-shrink: 0; }
    .field-value { color: #1a1a1a; word-break: break-word; }
    .field-value a { color: #0066cc; text-decoration: none; }
    .field-value a:hover { text-decoration: underline; }
    .specs-box { background: #f8f9fa; padding: 15px; border-radius: 6px; margin-top: 5px; white-space: pre-wrap; font-size: 14px; color: #333; }
    .footer { background: #f8f9fa; padding: 20px 30px; text-align: center; font-size: 13px; color: #888; border-top: 1px solid #eaeaea; }
    .badge { display: inline-block; background: #28a745; color: #fff; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: 600; }
    .reply-btn { display: inline-block; background: #1a1a1a; color: #fff; padding: 10px 25px; border-radius: 6px; text-decoration: none; font-weight: 600; margin-top: 10px; }
    .reply-btn:hover { background: #333; }
    @media (max-width: 480px) {
      .field { flex-direction: column; }
      .field-label { width: 100%; margin-bottom: 2px; }
      .content { padding: 15px; }
      .header { padding: 20px; }
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>New Custom Order Request</h1>
      <p>From your Shopify Store</p>
    </div>
    
    <div class="content">
      <!-- Product Section -->
      <div class="section">
        <div class="section-title">📦 Product Information</div>
        <div class="field">
          <span class="field-label">Product:</span>
          <span class="field-value"><strong>${data.productName || 'Not specified'}</strong></span>
        </div>
        <div class="field">
          <span class="field-label">Variant:</span>
          <span class="field-value">${data.productVariant || 'Default'}</span>
        </div>
        <div class="field">
          <span class="field-label">URL:</span>
          <span class="field-value"><a href="${data.productUrl}" target="_blank">${data.productUrl || 'N/A'}</a></span>
        </div>
      </div>

      <!-- Customer Section -->
      <div class="section">
        <div class="section-title">👤 Customer Details</div>
        <div class="field">
          <span class="field-label">Name:</span>
          <span class="field-value"><strong>${data.fullName || 'Not provided'}</strong></span>
        </div>
        <div class="field">
          <span class="field-label">Email:</span>
          <span class="field-value"><a href="mailto:${data.email}">${data.email || 'Not provided'}</a></span>
        </div>
        <div class="field">
          <span class="field-label">Phone:</span>
          <span class="field-value"><a href="tel:${data.phone}">${data.phone || 'Not provided'}</a></span>
        </div>
        <div class="field">
          <span class="field-label">Address:</span>
          <span class="field-value">${data.address || 'Not provided'}</span>
        </div>
      </div>

      <!-- Specifications Section -->
      <div class="section">
        <div class="section-title">📝 Specifications / Requirements</div>
        <div class="specs-box">${data.specifications || 'Not specified'}</div>
      </div>

      <!-- Action Section -->
      <div style="background: #e8f5e9; border-radius: 8px; padding: 20px; text-align: center;">
        <span class="badge">⏰ Action Required</span>
        <p style="margin-top: 10px; font-size: 15px; color: #333;">
          Contact customer within <strong>24 hours</strong> to finalize the order.
        </p>
        <a href="mailto:${data.email}?subject=Re: Custom Order Request - ${data.productName}" class="reply-btn">
          📧 Reply to Customer
        </a>
        <p style="margin-top: 15px; font-size: 12px; color: #888;">
          ⏰ Received: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
        </p>
      </div>
    </div>

    <div class="footer">
      <p>This is an automated message from Twenty2Yards.</p>
      <p>Reply to this email to contact the customer directly.</p>
    </div>
  </div>
</body>
</html>
  `;
};

// Main route handler
module.exports = async (req, res) => {
  try {
    const {
      fullName,
      email,
      phone,
      address,
      specifications,
      productName,
      productUrl,
      productVariant
    } = req.body;
    

    console.log('📨 New custom order request from:', fullName);
    console.log('📧 Customer email:', email);
    console.log('📦 Product:', productName);

    // Validate required fields
    const requiredFields = [
      { field: fullName, name: 'Full Name' },
      { field: email, name: 'Email Address' },
      { field: phone, name: 'Phone Number' },
      { field: specifications, name: 'Specifications' }
    ];

    for (const { field, name } of requiredFields) {
      if (!field || field.trim() === '') {
        return res.status(400).json({
          success: false,
          message: `Please fill in the "${name}" field.`
        });
      }
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid email address.'
      });
    }

    // Prepare email data
    const emailData = {
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      address: address ? address.trim() : 'Not provided',
      specifications: specifications.trim(),
      productName: productName || 'Not specified',
      productUrl: productUrl || 'Not specified',
      productVariant: productVariant || 'Default'
    };

    // Create transporter
    const transporter = createTransporter();

    // Verify connection
    try {
      await transporter.verify();
      console.log('✅ Email transporter verified');
    } catch (verifyError) {
      console.error('❌ Email transporter verification failed:', verifyError.message);
      return res.status(500).json({
        success: false,
        message: 'Email service configuration error. Please check your settings.'
      });
    }

    // Recipient email
    const recipientEmail = process.env.RECIPIENT_EMAIL || 'demotn26@gmail.com';
    const shopName = process.env.SHOP_NAME || 'Twenty2Yards';

    // Send main email
    const mailOptions = {
      from: `"${shopName}" <${process.env.EMAIL_USER}>`,
      to: recipientEmail,
      replyTo: email,
      subject: `🛠️ New Custom Order from ${fullName} (${productName || 'Product'})`,
      text: formatEmailBody(emailData),
      html: getHtmlTemplate(emailData)
    };

    console.log('📧 Sending to:', recipientEmail);
    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Email sent! Message ID:', info.messageId);

    // Send confirmation email to customer
    try {
      const customerMailOptions = {
        from: `"${shopName}" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: `Thank You for Your Custom Order - ${shopName}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 500px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
            <h2 style="color: #1a1a1a;">Thank You! 🎉</h2>
            <p>Hi <strong>${fullName}</strong>,</p>
            <p>We have received your custom order request for:</p>
            <div style="background: #f5f5f5; padding: 15px; border-radius: 8px; margin: 15px 0;">
              <p><strong>Product:</strong> ${productName || 'Not specified'}</p>
              <p><strong>Specifications:</strong></p>
              <p style="white-space: pre-wrap;">${specifications}</p>
            </div>
            <p>Our team will contact you within <strong>24 hours</strong> to discuss your requirements and finalize the order.</p>
            <p style="margin-top: 20px; color: #666; font-size: 14px;">
              If you have any questions, please reply to this email.
            </p>
            <hr style="border: none; border-top: 1px solid #eee;">
            <p style="color: #999; font-size: 12px;">© ${shopName} • All rights reserved</p>
          </div>
        `
      };

      await transporter.sendMail(customerMailOptions);
      console.log('✅ Customer confirmation email sent');
    } catch (customerError) {
      console.warn('⚠️ Customer email failed (continuing):', customerError.message);
    }

    // Return success
    res.status(200).json({
      success: true,
      message: 'Your custom order request has been sent successfully! We will contact you within 24 hours.',
      data: {
        to: recipientEmail,
        subject: mailOptions.subject,
        messageId: info.messageId
      }
    });

  } catch (error) {
    console.error('❌ Error sending email:', error);
    
    res.status(500).json({
      success: false,
      message: 'Failed to send custom order request. Please try again or email us directly.'
    });
  }
};