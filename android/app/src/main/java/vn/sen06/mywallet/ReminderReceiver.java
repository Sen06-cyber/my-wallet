package vn.sen06.mywallet;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

/** Shows a due reminder, and puts the alarms back after a reboot or an app update. */
public class ReminderReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context c, Intent i) {
        String a = i.getAction();
        if (Reminders.ACTION.equals(a)) {
            Reminders.post(c, i.getIntExtra("id", 0), i.getStringExtra("title"), i.getStringExtra("text"));
        } else if (Intent.ACTION_BOOT_COMPLETED.equals(a) || Intent.ACTION_MY_PACKAGE_REPLACED.equals(a)) {
            Reminders.restore(c);
        }
    }
}
