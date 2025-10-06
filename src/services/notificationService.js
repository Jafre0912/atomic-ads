class NotificationChannel {
  send(user, alert) {
    throw new Error('Send method must be implemented');
  }
}

class InAppChannel extends NotificationChannel {
  send(user, alert) {
    console.log(`[IN-APP] Sending to ${user.name}: [${alert.severity}] ${alert.title}`);
    return { success: true, channel: 'In-App' };
  }
}

class EmailChannel extends NotificationChannel {
  send(user, alert) {
    console.log(`[EMAIL] Faking email to ${user.name}: [${alert.severity}] ${alert.title}`);
    return { success: true, channel: 'Email' };
  }
}

class SMSChannel extends NotificationChannel {
    send(user, alert) {
      //SMS API like Twilio.
      console.log(`[SMS] Faking SMS to ${user.name}: [${alert.severity}] ${alert.title}`);
      return { success: true, channel: 'SMS' };
    }
  }

class NotificationService {
  constructor() {
    this.channels = {
      'In-App': new InAppChannel(),
      'Email': new EmailChannel(),
      'SMS': new SMSChannel(),
    };
  }

  sendNotification(user, alert, deliveryType = 'In-App') {
    const channel = this.channels[deliveryType];
    if (!channel) {
      console.error(`Error: Delivery type '${deliveryType}' not supported.`);
      return { success: false, error: 'Unsupported delivery type' };
    }
    return channel.send(user, alert);
  }
}

module.exports = new NotificationService();