import { ADMIN_INFO } from './constants';

export const sendToWhatsApp = (formData) => {
  const { fullName, email, phone, message, preferredDate, preferredTime } = formData;
  
  const whatsappMessage = `Hello! I would like to book an appointment for soft skills training.

*Name:* ${fullName}
*Email:* ${email}
*Phone:* ${phone}
*Preferred Date:* ${preferredDate}
*Preferred Time:* ${preferredTime}

*Message:*
${message}

Thank you!`;

  const encodedMessage = encodeURIComponent(whatsappMessage);
  const whatsappURL = `https://wa.me/${ADMIN_INFO.phone}?text=${encodedMessage}`;
  
  window.open(whatsappURL, '_blank');
};