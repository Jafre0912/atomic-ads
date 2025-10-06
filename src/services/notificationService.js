// src/services/notificationService.js

// --- STRATEGY PATTERN ---
// This allows us to easily add new notification channels (Email, SMS) in the future
// without changing the core logic.

class NotificationChannel {
  send(user, alert) {
    throw new Error('Send method must be implemented');
  }
}

class InAppChannel extends NotificationChannel {
  send(user, alert) {
    // In a real app, this would create a notification in a DB table for the user's UI to fetch.
    // For our simulation, we just log it.
    console.log(`[IN-APP] Sending to ${user.name}: [${alert.severity}] ${alert.title}`);
    return { success: true, channel: 'In-App' };
  }
}

class EmailChannel extends NotificationChannel {
  send(user, alert) {
    // Future implementation: integrate with an email API like SendGrid.
    console.log(`[EMAIL] Faking email to ${user.name}: [${alert.severity}] ${alert.title}`);
    return { success: true, channel: 'Email' };
  }
}

class SMSChannel extends NotificationChannel {
    send(user, alert) {
      // Future implementation: integrate with an SMS API like Twilio.
      console.log(`[SMS] Faking SMS to ${user.name}: [${alert.severity}] ${alert.title}`);
      return { success: true, channel: 'SMS' };
    }
  }

// --- Service that uses the strategy ---

class NotificationService {
  constructor() {
    this.channels = {
      'In-App': new InAppChannel(),
      'Email': new EmailChannel(),
      'SMS': new SMSChannel(),
    };
  }

  // The main method that other services will call
  sendNotification(user, alert, deliveryType = 'In-App') {
    const channel = this.channels[deliveryType];
    if (!channel) {
      console.error(`Error: Delivery type '${deliveryType}' not supported.`);
      return { success: false, error: 'Unsupported delivery type' };
    }
    // Here we can also log the delivery attempt to a NotificationDelivery model if needed
    return channel.send(user, alert);
  }
}

module.exports = new NotificationService();