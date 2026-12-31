package com.carhome.dashboard;

import android.content.ComponentName;
import android.content.Context;
import android.media.MediaMetadata;
import android.media.session.MediaController;
import android.media.session.MediaSessionManager;
import android.media.session.PlaybackState;
import android.os.Build;
import android.service.notification.NotificationListenerService;

import androidx.annotation.RequiresApi;

import org.json.JSONObject;

import java.util.List;

/**
 * Listens ONLY to active MediaSession metadata (song title, artist, play state).
 * Never reads or stores notification text.
 */
@RequiresApi(api = Build.VERSION_CODES.LOLLIPOP)
public class MediaListenerService extends NotificationListenerService {

    private static MediaController activeController;
    private static MediaListenerService instance;

    private final MediaController.Callback controllerCallback = new MediaController.Callback() {
        @Override
        public void onPlaybackStateChanged(PlaybackState state) {
            pushCurrentState();
        }

        @Override
        public void onMetadataChanged(MediaMetadata metadata) {
            pushCurrentState();
        }
    };

    private final MediaSessionManager.OnActiveSessionsChangedListener sessionsListener =
            new MediaSessionManager.OnActiveSessionsChangedListener() {
                @Override
                public void onActiveSessionsChanged(List<MediaController> controllers) {
                    bindBestController(controllers);
                }
            };

    @Override
    public void onListenerConnected() {
        super.onListenerConnected();
        instance = this;
        try {
            MediaSessionManager mgr = (MediaSessionManager) getSystemService(Context.MEDIA_SESSION_SERVICE);
            if (mgr == null) return;
            ComponentName cn = new ComponentName(this, MediaListenerService.class);
            mgr.addOnActiveSessionsChangedListener(sessionsListener, cn);
            bindBestController(mgr.getActiveSessions(cn));
        } catch (Exception ignored) {
        }
    }

    @Override
    public void onDestroy() {
        if (activeController != null) {
            try { activeController.unregisterCallback(controllerCallback); } catch (Exception ignored) {}
            activeController = null;
        }
        instance = null;
        super.onDestroy();
    }

    private void bindBestController(List<MediaController> controllers) {
        if (activeController != null) {
            try { activeController.unregisterCallback(controllerCallback); } catch (Exception ignored) {}
            activeController = null;
        }
        if (controllers == null || controllers.isEmpty()) return;
        MediaController picked = controllers.get(0);
        for (MediaController mc : controllers) {
            PlaybackState ps = mc.getPlaybackState();
            if (ps != null && ps.getState() == PlaybackState.STATE_PLAYING) {
                picked = mc;
                break;
            }
        }
        activeController = picked;
        activeController.registerCallback(controllerCallback);
        pushCurrentState();
    }

    public static void pushCurrentState() {
        if (activeController == null) return;
        try {
            MediaMetadata md = activeController.getMetadata();
            PlaybackState ps = activeController.getPlaybackState();
            String title = md != null ? md.getString(MediaMetadata.METADATA_KEY_TITLE) : null;
            String artist = md != null ? md.getString(MediaMetadata.METADATA_KEY_ARTIST) : null;
            boolean playing = ps != null && ps.getState() == PlaybackState.STATE_PLAYING;
            String pkg = activeController.getPackageName();

            JSONObject obj = new JSONObject();
            obj.put("title", title != null && !title.isEmpty() ? title : "Now Playing");
            obj.put("artist", artist != null ? artist : "");
            obj.put("source", pkg != null ? pkg : "Media Session");
            obj.put("playing", playing);
            MainActivity.pushJsToDashboard("if(window.carHomeSetMedia){window.carHomeSetMedia(" + obj.toString() + ");}");
        } catch (Exception ignored) {
        }
    }

    public static boolean sendTransport(String action) {
        if (activeController == null) return false;
        try {
            MediaController.TransportControls tc = activeController.getTransportControls();
            if ("play".equals(action)) tc.play();
            else if ("pause".equals(action)) tc.pause();
            else if ("prev".equals(action)) tc.skipToPrevious();
            else if ("next".equals(action)) tc.skipToNext();
            else return false;
            return true;
        } catch (Exception e) {
            return false;
        }
    }
}
