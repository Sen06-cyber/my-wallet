package vn.sen06.mywallet;

import android.app.Application;

import java.io.File;
import java.io.FileOutputStream;
import java.io.PrintWriter;
import java.io.StringWriter;
import java.nio.charset.StandardCharsets;

/** Saves any crash to files/crash.txt so the next launch can show it instead of closing silently. */
public class App extends Application {
    static final String CRASH_FILE = "crash.txt";

    @Override
    public void onCreate() {
        super.onCreate();
        final Thread.UncaughtExceptionHandler def = Thread.getDefaultUncaughtExceptionHandler();
        Thread.setDefaultUncaughtExceptionHandler((t, e) -> {
            try {
                StringWriter sw = new StringWriter();
                e.printStackTrace(new PrintWriter(sw));
                String txt = "Thread: " + t.getName() + "\nAndroid " + android.os.Build.VERSION.RELEASE
                        + " (" + android.os.Build.MODEL + ")\n\n" + sw;
                try (FileOutputStream fo = new FileOutputStream(new File(getFilesDir(), CRASH_FILE))) {
                    fo.write(txt.getBytes(StandardCharsets.UTF_8));
                }
            } catch (Throwable ignored) {
                // nothing more we can do
            }
            if (def != null) def.uncaughtException(t, e);
        });
    }
}
