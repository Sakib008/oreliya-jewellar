export const getOrderConfirmationTemplate = (orderId: string, total: number, items: any[]) => {
    return `
    <!DOCTYPE html>
    <html>
    <head>
        <style>
            body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #f9f9f9; padding: 20px; }
            .container { max-width: 600px; margin: 0 auto; background: #ffffff; padding: 40px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
            .header { text-align: center; border-bottom: 2px solid #f0f0f0; padding-bottom: 20px; margin-bottom: 30px; }
            .header h1 { color: #333; margin: 0; font-family: 'Playfair Display', serif; }
            .content { color: #555; line-height: 1.6; }
            .order-details { margin: 20px 0; background: #fafafa; padding: 20px; border-radius: 4px; }
            .item { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #eee; }
            .total { font-size: 1.2em; font-weight: bold; margin-top: 20px; text-align: right; color: #333; }
            .footer { text-align: center; margin-top: 40px; font-size: 0.8em; color: #888; }
            .btn { display: inline-block; background: #000; color: #fff; padding: 12px 24px; text-decoration: none; border-radius: 4px; margin-top: 20px; }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>Oreliya Jewelry</h1>
            </div>
            <div class="content">
                <h2>Thank you for your order!</h2>
                <p>Hi,</p>
                <p>We are getting your order ready to be shipped. We will notify you when it has been sent.</p>
                
                <div class="order-details">
                    <h3>Order #${orderId.slice(0, 8).toUpperCase()}</h3>
                    ${items.map(item => `
                        <div class="item">
                            <span>${item.name} (x${item.quantity})</span>
                            <span>₹${(item.price * item.quantity).toLocaleString()}</span>
                        </div>
                    `).join('')}
                    <div class="total">
                        Total: ₹${total.toLocaleString()}
                    </div>
                </div>

                <div style="text-align: center;">
                    <a href="https://oreliya-jewelry.vercel.app/account" class="btn">View Order</a>
                </div>
            </div>
            <div class="footer">
                <p>&copy; ${new Date().getFullYear()} Oreliya Jewelry. All rights reserved.</p>
                <p>If you have any questions, reply to this email.</p>
            </div>
        </div>
    </body>
    </html>
    `;
};

export const getWelcomeTemplate = (name: string) => {
    return `
    <!DOCTYPE html>
    <html>
    <head>
        <style>
            body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #f9f9f9; padding: 20px; }
            .container { max-width: 600px; margin: 0 auto; background: #ffffff; padding: 40px; border-radius: 8px; }
            .header { text-align: center; margin-bottom: 30px; }
            .content { color: #444; line-height: 1.6; text-align: center; }
            .btn { display: inline-block; background: #000; color: #fff; padding: 14px 28px; text-decoration: none; border-radius: 4px; margin-top: 20px; }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>Welcome to Oreliya</h1>
            </div>
            <div class="content">
                <h2>Hello ${name}!</h2>
                <p>We are thrilled to have you join our exclusive community of jewelry lovers.</p>
                <p>Discover our handcrafted collections and find specific pieces that tell your story.</p>
                <a href="https://oreliya-jewelry.vercel.app/shop" class="btn">Start Shopping</a>
            </div>
        </div>
    </body>
    </html>
    `;
};
