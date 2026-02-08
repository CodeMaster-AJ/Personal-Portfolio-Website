import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, transactionId, message } = body;

    // Validate required fields
    if (!name || !email || !phone || !transactionId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // WhatsApp message content
    const whatsappMessage = `*New Payment Details Received*

*Name:* ${name}
*Email:* ${email}
*Phone:* ${phone}
*Transaction ID:* ${transactionId}
*Custom Message:* ${message || 'No message provided'}

---
*Payment received via portfolio website*
*Timestamp:* ${new Date().toLocaleString()}`;

    // Send to WhatsApp using CallMeBot API (free service)
    const response = await fetch('https://api.callmebot.com/whatsapp/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        phone: '919592399567', // Your WhatsApp number
        message: whatsappMessage,
      }),
    });

    if (response.ok) {
      return NextResponse.json(
        { message: 'Payment details sent to WhatsApp successfully' },
        { status: 200 }
      );
    } else {
      // Fallback to WhatsApp Web API
      const whatsappUrl = `https://wa.me/919592399567?text=${encodeURIComponent(whatsappMessage)}`;
      return NextResponse.json(
        { 
          message: 'Payment details ready - Click to send via WhatsApp',
          whatsappUrl: whatsappUrl 
        },
        { status: 200 }
      );
    }

  } catch (error) {
    console.error('Error sending payment details:', error);
    return NextResponse.json(
      { error: 'Failed to send payment details' },
      { status: 500 }
    );
  }
}
