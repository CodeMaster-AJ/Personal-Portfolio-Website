'use client';

import { useState } from "react";
import Image from "next/image";
import ConstrainedBox from "@/components/core/constrained-box";
import ResponsiveBox from "@/components/core/ResponsiveBox";

const PaymentMainSection = () => {
  const [isCardFlipped, setIsCardFlipped] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    transactionId: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/send-payment-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok) {
        if (result.whatsappUrl) {
          // Open WhatsApp with pre-filled message
          window.open(result.whatsappUrl, '_blank');
          alert('Opening WhatsApp with your payment details. Please send the message!');
        } else {
          alert('Payment details sent to WhatsApp successfully!');
        }
        
        setFormData({
          name: '',
          email: '',
          phone: '',
          transactionId: '',
          message: ''
        });
      } else {
        alert(result.error || 'There was an error sending your details. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('There was an error sending your details. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ResponsiveBox
      classNames="dark:bg-[var(--bgColor)] bg-[var(--bgColor)] dark:bg-grid-white/[0.1] bg-grid-white/[0.1] min-h-screen items-center justify-center relative overflow-hidden rounded-md"
      id="payment"
    >
      <ConstrainedBox classNames="px-4 py-8 z-20 items-center justify-center">
        <div className="max-w-lg w-full mx-auto">
          {/* Card Flip Container */}
          <div className="relative w-full h-[500px] perspective-1000">
            <div 
              className={`absolute inset-0 w-full h-full transition-transform duration-700 transform-style-preserve-3d cursor-pointer ${
                isCardFlipped ? 'rotate-y-180' : ''
              }`}
              onClick={() => setIsCardFlipped(!isCardFlipped)}
            >
              {/* Front of Card */}
              <div className="absolute inset-0 w-full h-full backface-hidden rounded-lg shadow-xl bg-gradient-to-br from-blue-500 to-purple-600 p-6 flex flex-col items-center justify-center text-white">
                <div className="text-center">
                  <h2 className="text-2xl font-bold mb-4">Payment Details</h2>
                  <p className="text-sm opacity-90">Click to reveal payment options</p>
                  <div className="mt-6">
                    <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h5m-5 0l5 5m0-10l-5 5" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* Back of Card - QR Code */}
              <div className="absolute inset-0 w-full h-full backface-hidden rotate-y-180 rounded-lg shadow-xl bg-white p-6 overflow-y-auto">
                <div className="text-center">
                  <h3 className="text-xl font-bold mb-4 text-gray-800">Scan to Pay</h3>
                  <div className="bg-gray-100 p-4 rounded-lg mb-4 inline-block">
                    <Image
                      src="/images/GooglePay_QR.png"
                      alt="Payment QR Code"
                      width={200}
                      height={200}
                      className="rounded-lg"
                    />
                  </div>
                  <p className="text-sm text-gray-600 mb-6">Scan QR code with Google Pay</p>
                  
                  {/* Contact Form */}
                  <form onSubmit={handleSubmit} className="space-y-4 text-left max-w-md mx-auto">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        placeholder="Your Name"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        placeholder="your.email@example.com"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        placeholder="+91 98765 43210"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Transaction ID *</label>
                      <input
                        type="text"
                        name="transactionId"
                        value={formData.transactionId}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        placeholder="Enter your transaction ID"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Custom Message</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm resize-none"
                        placeholder="Any additional message..."
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors font-medium disabled:bg-gray-400 disabled:cursor-not-allowed text-sm"
                    >
                      {isSubmitting ? 'Sending...' : 'Send Payment Details'}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>

          {/* Instructions */}
          <div className="mt-8 text-center text-sm text-gray-600">
            <p>Click card to flip • Fill form or scan QR code to proceed</p>
          </div>
        </div>
      </ConstrainedBox>
    </ResponsiveBox>
  );
};

export default PaymentMainSection;
