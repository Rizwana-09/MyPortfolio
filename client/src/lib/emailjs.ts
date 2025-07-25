// EmailJS configuration
// This would be used for actual email functionality
export const emailConfig = {
  serviceId: process.env.VITE_EMAILJS_SERVICE_ID || 'your_service_id',
  templateId: process.env.VITE_EMAILJS_TEMPLATE_ID || 'your_template_id',
  publicKey: process.env.VITE_EMAILJS_PUBLIC_KEY || 'your_public_key',
};

export interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  subject: string;
  message: string;
}

export const sendEmail = async (formData: ContactFormData): Promise<boolean> => {
  try {
    // This would integrate with EmailJS or a backend API
    // For now, we'll simulate the email sending
    console.log('Sending email with data:', formData);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    return true;
  } catch (error) {
    console.error('Error sending email:', error);
    return false;
  }
};
