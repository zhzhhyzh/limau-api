//Keys

// URL
const tm_base_URL = "https://user.telematicssdk.com"
const tm_base_URL2 = "https://api.telematicssdk.com"
const tm_base_URL3 = "https://leaderboard.telematicssdk.com"
const tm_base_URL4 = "https://mobilesdk.telematicssdk.com"

const tm_reg_URL = "/v1/Registration/create"
const tm_login_URL = "/v1/Auth/Login"
const tm_refresh_URL = "/v1/Auth/RefreshToken"
const tm_trip_list_URL = "/trips/get/v1"
const tm_trip_detail_URL = "/trips/get/v1/"
const tm_stat_daily = "/indicators/v2/Statistics/daily"
const tm_stat_acc = "/indicators/v2/statistics"
const tm_score_daily = "/indicators/v2/Scores/safety/daily"
const tm_score_acc = "/indicators/v2/Scores/safety?startDate={{startDate}}&endDate={{endDate}}";
const tm_leaderboard = "/v1/Leaderboard"
const tm_my_leaderboard = "/v1/Leaderboard/user"
const tm_accumulate_score = "/indicators/v2/Scores/safety";
const tm_activate_tag = "/mobilesdk/incoming/incoming/tags/activate";
const tm_deactivate_tag = "/mobilesdk/incoming/incoming/tags/deactivateall";
const tm_get_tag = "mobilesdk/incoming/incoming/tags/getnow";

module.exports = {
    tm_base_URL: tm_base_URL,
    tm_base_URL2: tm_base_URL2,
    tm_base_URL3: tm_base_URL3,
    tm_base_URL4: tm_base_URL4,
    tm_reg_URL: tm_reg_URL,
    tm_login_URL: tm_login_URL,
    tm_refresh_URL: tm_refresh_URL,
    tm_trip_list_URL: tm_trip_list_URL,
    tm_trip_detail_URL: tm_trip_detail_URL,
    tm_stat_daily: tm_stat_daily,
    tm_stat_acc: tm_stat_acc,
    tm_score_daily: tm_score_daily,
    tm_score_acc: tm_score_acc,
    tm_leaderboard: tm_leaderboard,
    tm_accumulate_score: tm_accumulate_score,
    tm_my_leaderboard: tm_my_leaderboard,
    tm_activate_tag: tm_activate_tag,
    tm_deactivate_tag: tm_deactivate_tag,
    tm_get_tag: tm_get_tag
}
