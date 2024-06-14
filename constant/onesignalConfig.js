//Keys

// URL
const os_base_URL = "https://onesignal.com/api/v1/";
const os_notification_URL = "notifications";
const os_status_URL = "notifications/{{reference}}?app_id={{appID}}";
const os_user_URL = "apps/{{app_id}}/users/by/external_id/{{memberID}}";
const os_remove_subscription_URL = "apps/{{app_id}}/subscriptions/{{subscription_id}}";

module.exports = {
    os_base_URL: os_base_URL,
    os_notification_URL: os_notification_URL,
    os_status_URL: os_status_URL,
    os_user_URL: os_user_URL,
    os_remove_subscription_URL: os_remove_subscription_URL
}
