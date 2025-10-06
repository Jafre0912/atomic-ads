# Alerting & Notification Platform - SDE Intern Assessment

This project implements an extensible OOP-based Alerting and Notification Platform as required by the assessment. It uses the **Strategy Pattern** for notification channels and follows the **Single Responsibility Principle** by separating logic into services, controllers, and models.

While the MVP focuses on In-App notifications, the architecture is designed to easily support Email and SMS channels in the future with minimal code changes.

## Features

-   **Admin**: Create, update, and list alerts.
-   **Visibility**: Target alerts to the entire organization, specific teams, or individual users.
-   **User**: Receive alerts, mark them as read, and snooze them for the day.
-   **Reminders**: A simulated reminder system triggers notifications for unread/unsnoozed active alerts.
-   **Analytics**: An endpoint to view system-wide metrics.
-   **Extensible Design**: Uses the Strategy Pattern to easily add new notification channels.

## Tech Stack

-   **Backend**: Node.js, Express.js
-   **Database**: In-Memory (simulated using JS objects)

## Setup and Installation

1.  Clone the repository:
    ```bash
    git clone <your-repo-url>
    ```
2.  Navigate to the project directory:
    ```bash
    cd atomic-ads-alerts
    ```
3.  Install dependencies:
    ```bash
    npm install
    ```
4.  Run the server in development mode (with auto-reload):
    ```bash
    npm run start:dev
    ```
    The server will be available at `http://localhost:3000`.

## API Endpoints

You can use a tool like Postman to test these endpoints.

### Admin Routes

-   **Create Alert**: `POST /api/admin/alerts`
    -   Body (example):
        ```json
        {
          "title": "New Mandatory Security Update",
          "message": "Please update your systems by EOD.",
          "severity": "Critical",
          "deliveryType": "In-App",
          "startTime": "2025-10-07T09:00:00.000Z",
          "expiryTime": "2025-10-09T23:59:00.000Z",
          "visibility": {
            "type": "Team",
            "targets": [1]
          }
        }
        ```
-   **List All Alerts**: `GET /api/admin/alerts`
-   **Get Analytics**: `GET /api/admin/analytics`

### User Routes

-   **Get User's Alerts**: `GET /api/users/:userId/alerts` (e.g., `/api/users/101/alerts`)
-   **Mark Alert as Read**: `PATCH /api/users/:userId/alerts/:alertId/read` (e.g., `/api/users/101/alerts/1/read`)
-   **Snooze Alert**: `POST /api/users/:userId/alerts/:alertId/snooze` (e.g., `/api/users/101/alerts/1/snooze`)

### System Routes

-   **Trigger Reminder Check**: `POST /api/system/trigger-reminders`
    -   **Note**: This endpoint simulates the 2-hour cron job. Call this endpoint manually to trigger reminder notifications for all users based on the current state.