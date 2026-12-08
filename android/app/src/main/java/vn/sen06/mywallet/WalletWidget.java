package vn.sen06.mywallet;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.os.Bundle;
import android.util.Base64;
import android.widget.RemoteViews;

import org.json.JSONObject;

import java.io.File;
import java.io.FileOutputStream;
import java.util.Calendar;
import java.util.Iterator;
import java.util.Locale;

public class WalletWidget extends AppWidgetProvider {
    static final String PREFS = "widget";
    static final String PHOTO = "widget_photo.jpg";

    @Override
    public void onUpdate(Context c, AppWidgetManager m, int[] ids) {
        render(c, m, ids);
    }

    @Override
    public void onAppWidgetOptionsChanged(Context c, AppWidgetManager m, int id, Bundle options) {
        render(c, m, new int[]{id});
    }

    /** Called from the web app with the current month's daily totals and the latest photo. */
    static void save(Context c, String json) {
        try {
            JSONObject o = new JSONObject(json);
            File f = new File(c.getFilesDir(), PHOTO);
            if (o.has("photo") && !o.isNull("photo")) {
                String p = o.getString("photo");
                int k = p.indexOf(',');
                byte[] bytes = Base64.decode(k >= 0 ? p.substring(k + 1) : p, Base64.DEFAULT);
                try (FileOutputStream fo = new FileOutputStream(f)) {
                    fo.write(bytes);
                }
            } else if (o.optString("photoId", "").isEmpty()) {
                f.delete();
            }
            o.remove("photo");
            c.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit().putString("data", o.toString()).apply();
        } catch (Exception e) {
            return;
        }
        AppWidgetManager m = AppWidgetManager.getInstance(c);
        int[] ids = m.getAppWidgetIds(new ComponentName(c, WalletWidget.class));
        if (ids != null && ids.length > 0) render(c, m, ids);
    }

    static void render(Context c, AppWidgetManager m, int[] ids) {
        RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.widget_wallet);
        String today = money(0);
        String month = c.getString(R.string.widget_hint);
        try {
            String raw = c.getSharedPreferences(PREFS, Context.MODE_PRIVATE).getString("data", null);
            if (raw != null) {
                JSONObject o = new JSONObject(raw);
                Calendar cal = Calendar.getInstance();
                String mk = String.format(Locale.US, "%04d-%02d", cal.get(Calendar.YEAR), cal.get(Calendar.MONTH) + 1);
                String dk = mk + String.format(Locale.US, "-%02d", cal.get(Calendar.DAY_OF_MONTH));
                long t = 0;
                long sum = 0;
                if (mk.equals(o.optString("month"))) {
                    JSONObject days = o.optJSONObject("days");
                    if (days != null) {
                        Iterator<String> it = days.keys();
                        while (it.hasNext()) {
                            String key = it.next();
                            long val = days.optLong(key);
                            sum += val;
                            if (key.equals(dk)) t = val;
                        }
                    }
                }
                today = money(t);
                long budget = o.optLong("budget", 0);
                month = "Tháng " + (cal.get(Calendar.MONTH) + 1) + ": " + money(sum)
                        + (budget > 0 ? " · " + Math.round(sum * 100.0 / budget) + "%" : "");
            }
        } catch (Exception e) {
            // keep defaults
        }
        v.setTextViewText(R.id.w_today, today);
        v.setTextViewText(R.id.w_month, month);

        File f = new File(c.getFilesDir(), PHOTO);
        Bitmap bm = f.exists() ? decode(f, 720) : null;
        if (bm != null) v.setImageViewBitmap(R.id.w_photo, bm);
        else v.setImageViewResource(R.id.w_photo, R.drawable.widget_placeholder);

        Intent open = new Intent(c, MainActivity.class);
        open.setAction(Intent.ACTION_MAIN);
        open.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        v.setOnClickPendingIntent(R.id.w_root, PendingIntent.getActivity(c, 1, open,
                PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT));

        Intent cam = new Intent(c, MainActivity.class);
        cam.setAction(MainActivity.ACTION_CAPTURE);
        cam.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        v.setOnClickPendingIntent(R.id.w_cam, PendingIntent.getActivity(c, 2, cam,
                PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT));

        m.updateAppWidget(ids, v);
    }

    static Bitmap decode(File f, int max) {
        BitmapFactory.Options o = new BitmapFactory.Options();
        o.inJustDecodeBounds = true;
        BitmapFactory.decodeFile(f.getPath(), o);
        int sample = 1;
        while (Math.max(o.outWidth, o.outHeight) / (sample * 2) >= max) sample *= 2;
        BitmapFactory.Options o2 = new BitmapFactory.Options();
        o2.inSampleSize = sample;
        return BitmapFactory.decodeFile(f.getPath(), o2);
    }

    static String money(long v) {
        return String.format(Locale.GERMANY, "%,d", v) + "đ";
    }
}
