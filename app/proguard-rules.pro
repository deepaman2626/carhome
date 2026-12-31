# Keep JS bridge methods intact if shrinking is enabled later
-keepattributes JavascriptInterface
-keepclassmembers class com.carhome.dashboard.MainActivity$* {
    @android.webkit.JavascriptInterface <methods>;
}
