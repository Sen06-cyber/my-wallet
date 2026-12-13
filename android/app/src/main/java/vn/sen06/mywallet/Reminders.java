package vn.sen06.mywallet;

import android.Manifest;
import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.os.Build;

import org.json.JSONArray;
import org.json.JSONObject;

/** Bill and savings reminders that the page hands over, kept as inexact alarms so they fire with the app closed. */
final class Reminders {
    static final String PREFS = "reminders";
    static final String CHANNEL = "reminders";
    static final String ACTION = "vn.sen06.mywallet.REMIND";

    private Reminders() {
    }

    static void schedule(Context c, String json) {
        SharedPreferences p = c.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        cancelAll(c, p.getString("ids", ""));
        p.edit().putString("json", json == null ? "[]" : json).apply();
        apply(c, json);
    }

    static void restore(Context c) {
        SharedPreferences p = c.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        cancelAll(c, p.getString("ids", ""));
        apply(c, p.getString("json", "[]"));
    }

    private static Intent base(Context c) {
        return new Intent(c, ReminderReceiver.class).setAction(ACTION);
    }

    private static void apply(Context c, String json) {
        AlarmManager am = c.getSystemService(AlarmManager.class);
        StringBuilder ids = new StringBuilder();
        long now = System.currentTimeMillis();
        try {
            JSONArray a = new JSONArray(json == null ? "[]" : json);
            for (int k = 0; k < a.length() && k < 64; k++) {
                JSONObject o = a.getJSONObject(k);
                long at = o.optLong("at", 0);
                if (at <= now) continue;
                int id = o.optString("key", "r" + k).hashCode();
                Intent it = base(c)
                        .putExtra("id", id)
                        .putExtra("title", o.optString("title", "My Wallet"))
                        .putExtra("text", o.optString("text", ""));
                PendingIntent pi = PendingIntent.getBroadcast(c, id, it,
                        PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
                am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, pi);
                ids.append(id).append(',');
            }
        } catch (Exception e) {
            // bad data from the page; keep whatever was scheduled
        }
        c.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit().putString("ids", ids.toString()).apply();
    }

    private static void cancelAll(Context c, String ids) {
        AlarmManager am = c.getSystemService(AlarmManager.class);
        for (String s : ids.split(",")) {
            if (s.isEmpty()) continue;
            try {
                int id = Integer.parseInt(s);
                PendingIntent pi = PendingIntent.getBroadcast(c, id, base(c),
                        PendingIntent.FLAG_NO_CREATE | PendingIntent.FLAG_IMMUTABLE);
                if (pi != null) {
                    am.cancel(pi);
                    pi.cancel();
                }
            } catch (NumberFormatException ignored) {
                // skip
            }
        }
    }

    static boolean allowed(Context c) {
        if (Build.VERSION.SDK_INT >= 33
                && c.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
            return false;
        }
        return c.getSystemService(NotificationManager.class).areNotificationsEnabled();
    }

    static void post(Context c, int id, String title, String text) {
        NotificationManager nm = c.getSystemService(NotificationManager.class);
        NotificationChannel ch = new NotificationChannel(CHANNEL, "Nhắc hóa đơn và tiết kiệm", NotificationManager.IMPORTANCE_DEFAULT);
        ch.setDescription("Báo trước khi hóa đơn đến hạn và khi sổ tiết kiệm đáo hạn");
        nm.createNotificationChannel(ch);
        if (!allowed(c)) return;
        Intent open = new Intent(c, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        PendingIntent pi = PendingIntent.getActivity(c, id, open, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        Notification n = new Notification.Builder(c, CHANNEL)
                .setSmallIcon(R.drawable.ic_stat_notify)
                .setColor(0xFFE2557F)
                .setContentTitle(title == null ? "My Wallet" : title)
                .setContentText(text)
                .setStyle(new Notification.BigTextStyle().bigText(text))
                .setContentIntent(pi)
                .setAutoCancel(true)
                .build();
        nm.notify(id, n);
    }
}
