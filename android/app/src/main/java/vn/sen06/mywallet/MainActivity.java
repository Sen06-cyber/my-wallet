package vn.sen06.mywallet;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.ContentValues;
import android.content.Intent;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.Matrix;
import android.graphics.Paint;
import android.graphics.Rect;
import android.media.ExifInterface;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.CancellationSignal;
import android.os.Environment;
import android.provider.MediaStore;
import android.util.Base64;
import android.util.Log;
import android.view.ViewGroup;
import android.view.Window;
import android.webkit.RenderProcessGoneDetail;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;
import android.view.WindowInsetsController;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import androidx.core.content.ContextCompat;
import androidx.core.content.FileProvider;
import androidx.credentials.Credential;
import androidx.credentials.CredentialManager;
import androidx.credentials.CredentialManagerCallback;
import androidx.credentials.CustomCredential;
import androidx.credentials.GetCredentialRequest;
import androidx.credentials.GetCredentialResponse;
import androidx.credentials.exceptions.GetCredentialCancellationException;
import androidx.credentials.exceptions.GetCredentialException;
import com.google.android.libraries.identity.googleid.GetSignInWithGoogleOption;
import com.google.android.libraries.identity.googleid.GoogleIdTokenCredential;
import com.google.mlkit.vision.common.InputImage;
import com.google.mlkit.vision.text.Text;
import com.google.mlkit.vision.text.TextRecognition;
import com.google.mlkit.vision.text.TextRecognizer;
import com.google.mlkit.vision.text.latin.TextRecognizerOptions;
import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;

public class MainActivity extends Activity {
    static final String HOME = "https://sen06-cyber.github.io/my-wallet/";
    static final String HOST = "sen06-cyber.github.io";
    static final String ACTION_CAPTURE = "vn.sen06.mywallet.CAPTURE";
    static final int REQ_INPUT_CAMERA = 11;
    static final int REQ_PICK = 12;
    static final int REQ_WIDGET_CAMERA = 13;
    static final int REQ_NOTIFY = 14;

    static final String OFFLINE = "<!doctype html><html><head><meta charset='utf-8'>"
            + "<meta name='viewport' content='width=device-width,initial-scale=1'><style>"
            + "body{margin:0;height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;"
            + "gap:16px;background:#1b2658;color:#fff;font-family:sans-serif;text-align:center;padding:24px;box-sizing:border-box}"
            + "button{border:0;border-radius:14px;padding:14px 26px;background:#ff8fb3;color:#2a1030;font-size:16px;font-weight:600}"
            + "</style></head><body><div style='font-size:20px;font-weight:600'>Chưa kết nối được</div>"
            + "<div style='opacity:.85;line-height:1.5'>Lần mở đầu tiên My Wallet cần có mạng.<br>Sau đó app dùng được cả khi không có mạng.</div>"
            + "<button onclick='MyWalletAndroid.retry()'>Thử lại</button>"
            + "<script>setTimeout(function(){MyWalletAndroid.retry()},6000)</script></body></html>";

    WebView web;
    ValueCallback<Uri[]> fileCb;
    Uri camUri;
    File camFile;
    String pendingPhoto;
    boolean pageReady;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        File crash = new File(getFilesDir(), App.CRASH_FILE);
        if (crash.exists()) {
            showCrash(crash);
            return;
        }
        web = new WebView(this);
        setContentView(web);
        web.setBackgroundColor(Color.parseColor("#1b2658"));

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(true);
        s.setTextZoom(100);
        s.setUserAgentString(s.getUserAgentString() + " MyWalletAndroid/1");

        web.addJavascriptInterface(new Bridge(), "MyWalletAndroid");
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if (HOST.equals(u.getHost())) return false;
                try {
                    startActivity(new Intent(Intent.ACTION_VIEW, u));
                } catch (ActivityNotFoundException e) {
                    // nothing can open it; ignore
                }
                return true;
            }

            @Override
            public void onPageFinished(WebView v, String url) {
                pageReady = true;
                deliverPending();
            }

            @Override
            public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
                if (web != null) {
                    web.destroy();
                    web = null;
                }
                recreate();
                return true;
            }

            @Override
            public void onReceivedError(WebView v, WebResourceRequest r, WebResourceError e) {
                if (r.isForMainFrame()) {
                    pageReady = false;
                    v.loadDataWithBaseURL(null, OFFLINE, "text/html", "utf-8", null);
                }
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
                return chooseFile(cb, p);
            }
        });

        web.loadUrl(HOME);
        applyBars(Color.parseColor("#1b2658"), Color.parseColor("#1b2658"));
        handleIntent(getIntent());
    }

    void showCrash(File f) {
        String txt;
        try {
            txt = new String(Files.readAllBytes(f.toPath()), StandardCharsets.UTF_8);
        } catch (Exception e) {
            txt = e.toString();
        }
        LinearLayout box = new LinearLayout(this);
        box.setOrientation(LinearLayout.VERTICAL);
        box.setPadding(40, 60, 40, 40);
        box.setBackgroundColor(Color.parseColor("#1b2658"));
        TextView title = new TextView(this);
        title.setText("My Wallet gặp lỗi ở lần mở trước. Hãy chụp màn hình này gửi cho Claude.");
        title.setTextColor(Color.WHITE);
        title.setTextSize(16);
        Button again = new Button(this);
        again.setText("Mở lại app");
        again.setOnClickListener(v -> {
            f.delete();
            recreate();
        });
        TextView body = new TextView(this);
        body.setText(txt);
        body.setTextColor(Color.parseColor("#FFD3DF"));
        body.setTextSize(11);
        body.setTextIsSelectable(true);
        ScrollView sv = new ScrollView(this);
        sv.addView(body);
        box.addView(title);
        box.addView(again);
        box.addView(sv, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, 0, 1f));
        setContentView(box);
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        handleIntent(intent);
    }

    void handleIntent(Intent i) {
        if (i != null && i.getBooleanExtra("mw_selftest", false)) {
            i.removeExtra("mw_selftest");
            selfTest();
        }
        if (i != null && ACTION_CAPTURE.equals(i.getAction())) {
            i.setAction(Intent.ACTION_MAIN);
            try {
                launchCamera(REQ_WIDGET_CAMERA);
            } catch (Exception e) {
                // no camera app; just stay on the home screen
            }
        }
    }

    @Override
    public void onBackPressed() {
        if (web != null && web.canGoBack()) web.goBack();
        else super.onBackPressed();
    }

    boolean chooseFile(ValueCallback<Uri[]> cb, WebChromeClient.FileChooserParams p) {
        if (fileCb != null) fileCb.onReceiveValue(null);
        fileCb = cb;
        boolean image = false;
        String[] types = p.getAcceptTypes();
        if (types != null) {
            for (String t : types) {
                if (t != null && t.startsWith("image")) image = true;
            }
        }
        try {
            if (image && p.isCaptureEnabled()) {
                launchCamera(REQ_INPUT_CAMERA);
                return true;
            }
            boolean multi = p.getMode() == WebChromeClient.FileChooserParams.MODE_OPEN_MULTIPLE;
            Intent i;
            if (image && Build.VERSION.SDK_INT >= 33) {
                i = new Intent(MediaStore.ACTION_PICK_IMAGES);
                if (multi) {
                    int max = Math.min(100, MediaStore.getPickImagesMaxLimit());
                    if (max > 1) i.putExtra(MediaStore.EXTRA_PICK_IMAGES_MAX, max);
                }
            } else {
                i = new Intent(Intent.ACTION_GET_CONTENT);
                i.addCategory(Intent.CATEGORY_OPENABLE);
                i.setType(image ? "image/*" : "*/*");
                if (multi) i.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true);
            }
            startActivityForResult(i, REQ_PICK);
        } catch (Exception e) {
            if (fileCb != null) fileCb.onReceiveValue(null);
            fileCb = null;
        }
        return true;
    }

    void launchCamera(int req) {
        File dir = new File(getCacheDir(), "camera");
        if (!dir.exists()) dir.mkdirs();
        File[] old = dir.listFiles();
        if (old != null) {
            for (File f : old) f.delete();
        }
        camFile = new File(dir, "cap_" + System.currentTimeMillis() + ".jpg");
        camUri = FileProvider.getUriForFile(this, getPackageName() + ".files", camFile);
        Intent i = new Intent(MediaStore.ACTION_IMAGE_CAPTURE);
        i.putExtra(MediaStore.EXTRA_OUTPUT, camUri);
        i.addFlags(Intent.FLAG_GRANT_WRITE_URI_PERMISSION | Intent.FLAG_GRANT_READ_URI_PERMISSION);
        startActivityForResult(i, req);
    }

    @Override
    protected void onActivityResult(int req, int res, Intent data) {
        super.onActivityResult(req, res, data);
        if (req == REQ_INPUT_CAMERA || req == REQ_PICK) {
            if (fileCb == null) return;
            Uri[] out = null;
            if (res == RESULT_OK) {
                if (req == REQ_INPUT_CAMERA) {
                    out = new Uri[]{camUri};
                } else if (data != null) {
                    if (data.getClipData() != null && data.getClipData().getItemCount() > 0) {
                        int n = data.getClipData().getItemCount();
                        out = new Uri[n];
                        for (int k = 0; k < n; k++) out[k] = data.getClipData().getItemAt(k).getUri();
                    } else if (data.getData() != null) {
                        out = new Uri[]{data.getData()};
                    }
                }
            }
            fileCb.onReceiveValue(out);
            fileCb = null;
        } else if (req == REQ_WIDGET_CAMERA && res == RESULT_OK && camFile != null) {
            final File f = camFile;
            new Thread(() -> {
                final String d = encodePhoto(f);
                runOnUiThread(() -> {
                    if (d != null) {
                        pendingPhoto = d;
                        deliverPending();
                    }
                });
            }).start();
        }
    }

    String encodePhoto(File f) {
        try {
            BitmapFactory.Options o = new BitmapFactory.Options();
            o.inJustDecodeBounds = true;
            BitmapFactory.decodeFile(f.getPath(), o);
            int sample = 1;
            while (Math.max(o.outWidth, o.outHeight) / (sample * 2) >= 1600) sample *= 2;
            BitmapFactory.Options o2 = new BitmapFactory.Options();
            o2.inSampleSize = sample;
            Bitmap bm = BitmapFactory.decodeFile(f.getPath(), o2);
            if (bm == null) return null;
            int ori = new ExifInterface(f.getPath()).getAttributeInt(ExifInterface.TAG_ORIENTATION, ExifInterface.ORIENTATION_NORMAL);
            int rot = ori == ExifInterface.ORIENTATION_ROTATE_90 ? 90
                    : ori == ExifInterface.ORIENTATION_ROTATE_180 ? 180
                    : ori == ExifInterface.ORIENTATION_ROTATE_270 ? 270 : 0;
            if (rot != 0) {
                Matrix m = new Matrix();
                m.postRotate(rot);
                bm = Bitmap.createBitmap(bm, 0, 0, bm.getWidth(), bm.getHeight(), m, true);
            }
            ByteArrayOutputStream out = new ByteArrayOutputStream();
            bm.compress(Bitmap.CompressFormat.JPEG, 88, out);
            return "data:image/jpeg;base64," + Base64.encodeToString(out.toByteArray(), Base64.NO_WRAP);
        } catch (Exception e) {
            return null;
        }
    }

    void deliverPending() {
        if (pendingPhoto == null || !pageReady || web == null) return;
        String js = "window.receiveNativePhoto && window.receiveNativePhoto('" + pendingPhoto + "')";
        pendingPhoto = null;
        web.evaluateJavascript(js, null);
    }

    void applyBars(int top, int bottom) {
        Window w = getWindow();
        w.setStatusBarColor(top);
        w.setNavigationBarColor(bottom);
        boolean lightTop = Color.luminance(top) > 0.5f;
        boolean lightBottom = Color.luminance(bottom) > 0.5f;
        if (Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController c = w.getInsetsController();
            if (c != null) {
                int mask = WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS | WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS;
                int val = (lightTop ? WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS : 0)
                        | (lightBottom ? WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS : 0);
                c.setSystemBarsAppearance(val, mask);
            }
        }
    }

    class Bridge {
        @JavascriptInterface
        public void updateWidget(String json) {
            WalletWidget.save(MainActivity.this, json);
        }

        @JavascriptInterface
        public boolean saveText(String name, String text) {
            try {
                ContentValues v = new ContentValues();
                v.put(MediaStore.MediaColumns.DISPLAY_NAME, name);
                v.put(MediaStore.MediaColumns.MIME_TYPE, name.endsWith(".csv") ? "text/csv" : "application/json");
                v.put(MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS);
                Uri u = getContentResolver().insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, v);
                if (u == null) return false;
                try (OutputStream os = getContentResolver().openOutputStream(u)) {
                    if (os == null) return false;
                    os.write(text.getBytes(StandardCharsets.UTF_8));
                }
                return true;
            } catch (Exception e) {
                return false;
            }
        }

        @JavascriptInterface
        public void setBars(String top, String bottom) {
            runOnUiThread(() -> {
                try {
                    applyBars(Color.parseColor(top), Color.parseColor(bottom));
                } catch (Exception e) {
                    // bad colour string; keep current bars
                }
            });
        }

        @JavascriptInterface
        public void retry() {
            runOnUiThread(() -> web.loadUrl(HOME));
        }

        @JavascriptInterface
        public void googleSignIn(String webClientId) {
            runOnUiThread(() -> startGoogleSignIn(webClientId));
        }

        @JavascriptInterface
        public void setReminders(String json) {
            Reminders.schedule(MainActivity.this, json);
        }

        @JavascriptInterface
        public boolean notifyOk() {
            return Reminders.allowed(MainActivity.this);
        }

        @JavascriptInterface
        public void askNotify() {
            runOnUiThread(() -> {
                if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission(android.Manifest.permission.POST_NOTIFICATIONS)
                        != android.content.pm.PackageManager.PERMISSION_GRANTED) {
                    requestPermissions(new String[]{android.Manifest.permission.POST_NOTIFICATIONS}, REQ_NOTIFY);
                } else {
                    sendNotifyResult();
                }
            });
        }

        @JavascriptInterface
        public boolean saveImage(String name, String b64) {
            try {
                byte[] bytes = Base64.decode(b64, Base64.DEFAULT);
                ContentValues v = new ContentValues();
                v.put(MediaStore.MediaColumns.DISPLAY_NAME, name);
                v.put(MediaStore.MediaColumns.MIME_TYPE, "image/png");
                v.put(MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_PICTURES + "/MyWallet");
                Uri u = getContentResolver().insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, v);
                if (u == null) return false;
                try (OutputStream os = getContentResolver().openOutputStream(u)) {
                    if (os == null) return false;
                    os.write(bytes);
                }
                return true;
            } catch (Exception e) {
                return false;
            }
        }

        @JavascriptInterface
        public void shareImage(String name, String b64) {
            try {
                byte[] bytes = Base64.decode(b64, Base64.DEFAULT);
                File dir = new File(getCacheDir(), "share");
                if (!dir.exists()) dir.mkdirs();
                File f = new File(dir, name.replaceAll("[^A-Za-z0-9._-]", "_"));
                Files.write(f.toPath(), bytes);
                Uri u = FileProvider.getUriForFile(MainActivity.this, getPackageName() + ".files", f);
                Intent send = new Intent(Intent.ACTION_SEND).setType("image/png").putExtra(Intent.EXTRA_STREAM, u)
                        .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                runOnUiThread(() -> {
                    try {
                        startActivity(Intent.createChooser(send, "Chia sẻ tổng kết tháng"));
                    } catch (Exception e) {
                        // no app can take it
                    }
                });
            } catch (Exception e) {
                // could not write the file
            }
        }

        @JavascriptInterface
        public void ocr(String b64) {
            new Thread(() -> {
                try {
                    byte[] bytes = Base64.decode(b64, Base64.DEFAULT);
                    Bitmap bm = BitmapFactory.decodeByteArray(bytes, 0, bytes.length);
                    if (bm == null) {
                        sendOcr(null, "không mở được ảnh");
                        return;
                    }
                    readText(bm, MainActivity.this::sendOcr);
                } catch (Throwable t) {
                    sendOcr(null, String.valueOf(t.getMessage()));
                }
            }).start();
        }
    }

    interface TextResult {
        void done(String json, String error);
    }

    // On-device text reading (ML Kit). Returns every line with its box so the page can
    // find the amount next to words like "Tổng cộng".
    void readText(Bitmap bm, TextResult cb) {
        final TextRecognizer r;
        try {
            r = TextRecognition.getClient(TextRecognizerOptions.DEFAULT_OPTIONS);
        } catch (Throwable t) {
            cb.done(null, "máy này chưa đọc được chữ trong ảnh");
            return;
        }
        try {
            readWith(r, bm, cb);
        } catch (Throwable t) {
            cb.done(null, "máy này chưa đọc được chữ trong ảnh");
        }
    }

    void readWith(TextRecognizer r, Bitmap bm, TextResult cb) {
        r.process(InputImage.fromBitmap(bm, 0))
                .addOnSuccessListener(text -> {
                    try {
                        JSONArray lines = new JSONArray();
                        for (Text.TextBlock b : text.getTextBlocks()) {
                            for (Text.Line l : b.getLines()) {
                                JSONObject o = new JSONObject();
                                o.put("t", l.getText());
                                Rect box = l.getBoundingBox();
                                if (box != null) {
                                    o.put("x", box.left);
                                    o.put("y", box.top);
                                    o.put("w", box.width());
                                    o.put("h", box.height());
                                }
                                lines.put(o);
                            }
                        }
                        JSONObject out = new JSONObject();
                        out.put("w", bm.getWidth());
                        out.put("h", bm.getHeight());
                        out.put("lines", lines);
                        cb.done(out.toString(), null);
                    } catch (Exception e) {
                        cb.done(null, String.valueOf(e.getMessage()));
                    }
                    r.close();
                })
                .addOnFailureListener(e -> {
                    String m = String.valueOf(e.getMessage());
                    cb.done(null, m.contains("download") || m.contains("Waiting") ? "bộ đọc chữ đang tải về, thử lại sau ít phút" : m);
                    r.close();
                });
    }

    void sendOcr(String json, String error) {
        String js = "window.onOcr && window.onOcr("
                + (json == null ? "null" : JSONObject.quote(json)) + ","
                + (error == null ? "null" : JSONObject.quote(error)) + ")";
        runOnUiThread(() -> {
            if (web != null) web.evaluateJavascript(js, null);
        });
    }

    void sendNotifyResult() {
        boolean ok = Reminders.allowed(this);
        runOnUiThread(() -> {
            if (web != null) web.evaluateJavascript("window.onNotifyPerm && window.onNotifyPerm(" + ok + ")", null);
        });
    }

    @Override
    public void onRequestPermissionsResult(int req, String[] perms, int[] res) {
        super.onRequestPermissionsResult(req, perms, res);
        if (req == REQ_NOTIFY) sendNotifyResult();
    }

    // Used only by the CI emulator test: shows a reminder in a few seconds and reads text from a drawn receipt.
    void selfTest() {
        try {
            JSONArray a = new JSONArray();
            JSONObject o = new JSONObject();
            o.put("key", "selftest");
            o.put("at", System.currentTimeMillis() + 6000);
            o.put("title", "Hôm nay đến hạn: Tiền điện");
            o.put("text", "650.000đ. Chạm để mở My Wallet.");
            a.put(o);
            Reminders.schedule(this, a.toString());
        } catch (Exception e) {
            Log.i("MWTEST", "reminder error " + e);
        }
        Bitmap bm = Bitmap.createBitmap(900, 520, Bitmap.Config.ARGB_8888);
        Canvas cv = new Canvas(bm);
        cv.drawColor(Color.WHITE);
        Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
        p.setColor(Color.BLACK);
        p.setTextSize(46);
        cv.drawText("HIGHLANDS COFFEE", 40, 80, p);
        cv.drawText("Tra sen vang      45.000", 40, 180, p);
        cv.drawText("Tong thanh toan   75.000", 40, 300, p);
        cv.drawText("Tien khach dua   100.000", 40, 400, p);
        readText(bm, (json, err) -> Log.i("MWTEST", "ocr " + (json != null ? json : "error " + err)));
    }

    // Google blocks its sign-in page inside WebViews, so the app asks Android's
    // Credential Manager for a Google ID token and hands it to the page.
    private void startGoogleSignIn(String webClientId) {
        try {
            GetSignInWithGoogleOption option = new GetSignInWithGoogleOption.Builder(webClientId).build();
            GetCredentialRequest request = new GetCredentialRequest.Builder().addCredentialOption(option).build();
            CredentialManager.create(this).getCredentialAsync(this, request, new CancellationSignal(),
                    ContextCompat.getMainExecutor(this),
                    new CredentialManagerCallback<GetCredentialResponse, GetCredentialException>() {
                        @Override
                        public void onResult(GetCredentialResponse result) {
                            Credential c = result.getCredential();
                            if (c instanceof CustomCredential
                                    && GoogleIdTokenCredential.TYPE_GOOGLE_ID_TOKEN_CREDENTIAL.equals(c.getType())) {
                                try {
                                    GoogleIdTokenCredential g = GoogleIdTokenCredential.createFrom(((CustomCredential) c).getData());
                                    sendGoogleResult(g.getIdToken(), null);
                                } catch (Exception e) {
                                    sendGoogleResult(null, "Không đọc được tài khoản Google");
                                }
                            } else {
                                sendGoogleResult(null, "Không nhận được tài khoản Google");
                            }
                        }

                        @Override
                        public void onError(GetCredentialException e) {
                            if (e instanceof GetCredentialCancellationException) sendGoogleResult(null, "cancel");
                            else sendGoogleResult(null, e.getClass().getSimpleName() + ": " + e.getMessage());
                        }
                    });
        } catch (Throwable t) {
            sendGoogleResult(null, t.toString());
        }
    }

    private void sendGoogleResult(String token, String error) {
        String js = "window.onGoogleToken && window.onGoogleToken("
                + (token == null ? "null" : JSONObject.quote(token)) + ","
                + (error == null ? "null" : JSONObject.quote(error)) + ")";
        runOnUiThread(() -> web.evaluateJavascript(js, null));
    }
}
