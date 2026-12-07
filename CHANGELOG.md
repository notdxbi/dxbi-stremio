# Changelog

## 2.38.11

- **Stream filters hide what they should.** With clean stream rows on, picking 1080p updated the count ("12 of 22") but 4K, HDR and Dolby Vision streams stayed in the list on Stremio's grouped stream panel. Filtered streams now really disappear, for every filter (quality, source, provider, language, HDR, cached). Thanks to 2rakam9harf for the fix and its test (#135).
- **One clock in the player.** Stremio 6.2 added its own player clock (Settings, Player). With dx.bi's clock on as well, two clocks stacked in the corner; Stremio's now steps aside while dx.bi's (which also says when the video ends) is on.

## 2.38.10

- **Sign in with Facebook.** Stremio accounts made with Facebook have no password, so they couldn't sign in to the phone apps: the Android and iPhone sign-in screens only asked for an email and password. Both now have **Continue with Facebook**. It opens Facebook in your browser; sign in there, come back to dx.bi, and you're signed in. On Stremio's own sign-in page (desktop app, TV app, plugin), the Facebook button now waits 5 minutes for you to finish in the browser instead of 25 seconds, says what it's waiting for, and has a Cancel button.

## 2.38.9

- **Phones: bigger posters that are easier to tap.** Held upright, a phone showed four posters across each row, each only about as wide as a thumb, so it was easy to open the wrong title. Rows now show about two and three-quarter posters across, as in Stremio's own phone app and on dxbi.zip, and Continue Watching cards are bigger too. This applies to the phone app, to the TV app on a phone, and to dx.bi in a phone's browser.
- **Phone app: clearer row headings.** Row titles are larger, with a "SEE ALL" link that's easier to hit. The Discover and search grids keep three posters across, with a little more space between them and rounder corners.

## 2.38.8

- **Stremio Enhanced: dx.bi's settings are back.** Stremio's redesigned Settings has no room for Stremio Enhanced's Themes/Plugins section, so plugin users had no way to change dx.bi's options. dx.bi now adds its own "dx.bi" page to Settings there, as it does on TVs and in browsers, saved by Stremio Enhanced. (Themes and plugins themselves can still be added in Enhanced's themes and plugins folders.)

## 2.38.7

- **TV remotes: long lists in Settings no longer seem stuck.** In Settings → Player → Default Subtitles Language (and other long pick lists), the selection moved down the list but the list didn't scroll with it, so it looked frozen; quick or held presses could also count as one. The list now follows the selection and every press counts.
- **Samsung phones: Home and Back gestures work on the first swipe (#128).** The phone app hid the navigation bar, so with Samsung's "Swipe from bottom" gestures the first swipe only brought the bar back. The navigation bar now stays visible under the app (the status bar stays hidden), and dx.bi's screens end just above it.
- **Stremio's latest web update, checked on every platform.** Stremio's new build (335a597) adds an Interface zoom slider, account import for Profiles and subtitle auto-sync. dx.bi works with it on desktop, phones, TVs and in the browser; its new sliders, radio buttons and avatar rings now use dx.bi's colour instead of Stremio's purple.
- **Desktop: the Discord status offer fits narrow windows.** In a window under ~700 px wide (a tiled or half-screen window) its text ran one word to a line; it now uses the window's width and puts its buttons under the text when needed.

## 2.38.6

- **Syncing viewers across devices is now off unless you turn it on.** To know which Stremio account your viewers belong to, sync sends your Stremio login key to dx.bi's sync server, which asks Stremio's own API whose it is. The key is never saved, but it does leave your device, so it's now your choice: Settings → Browsing & library → Keep viewers the same on every device. It's switched off once for everyone after this update, so if you used it, turn it back on on each device. Turning it on explains what is sent first (thanks to REVENGE977 for raising it).

## 2.38.5

- **dx.bi's settings are back on TVs and in the browser version.** Stremio redesigned its Settings page into a menu of pages, and dx.bi's section had nowhere to go, so on TVs and in browsers it simply vanished. dx.bi now has its own "dx.bi" entry at the top of that menu: on a TV it holds dx.bi settings, Who's watching, Customise Home, the streaming server, Report a problem and Support; in a browser, all of dx.bi's options.
- **The remote works in Customise Home again (Fire TV).** OK on a remote can arrive twice, which opened Customise Home twice; the copy left underneath then caught every key press, so nothing moved. It now opens once, and a leftover copy can't take the remote.
- **No more two big screens on Home.** Stremio added its own billboard (Settings → Interface → Show Spotlight), which appeared under dx.bi's. With dx.bi's billboard on, Stremio's is hidden; switch dx.bi's off to use Stremio's.
- **Phones and TVs: a stream that drops out no longer throws you out of the episode.** When a file host stops answering for a while (pixeldrain did, near the end of episodes), the player now picks the stream up again where it stopped instead of closing. If it still can't in the last minute and a half (the credits), the episode counts as finished and Up Next carries on.
- **Scrollbars you can see and grab.** They were so faint that the stream list looked like it had none.

## 2.38.4

- **Phones: open a stream in another app when dx.bi's player can't play it.** Some files use formats dx.bi's player can't handle. Instead of closing with a short message, it now asks whether to open the stream in VLC, mpv or MX Player, which often can, or to pick another stream (#122).
- **Phones: Who's watching is on the Profile screen.** Switch between the people who watch on this phone, add someone, or press and hold to remove them. Each has their own list, progress and stats.
- **Home keeps its layout with the dx.bi look switched off.** Without the dx.bi theme, Home showed only the first row and an empty gap below it. Rows now sit as they do in Stremio (Stremio Enhanced plugin).
- **Discord status is offered once.** Showing what you're watching on Discord is off until you switch it on, so many people only saw Discord's own "Playing dx.bi". If Discord is running, dx.bi now asks once whether to show it (dx.bi app). It still follows mpv and VLC if you switch it on mid-session.
- **Faster, sharper playback in Stremio's desktop shells.** In stremio-linux-shell, stremio-shell-ng and other shells that play through mpv, dx.bi no longer has the streaming server convert HEVC releases. mpv plays them itself, so they start sooner and look as sharp as without dx.bi.
- **Better problem reports.** Report a problem now includes what dx.bi's own player did on phones and TVs (the kind of file, and why it stopped), asks for a few words about the problem, and no longer counts Stremio's harmless Chromecast notice as an error.
- **The installers try again** if a download fails partway, instead of stopping.

## 2.38.3

- **Discord shows what you're watching.** Your status used to say "Watching dx.bi". It now names the show, like "Watching Breaking Bad S1 E1", or just the film's name for a movie. The season and episode stay on your profile card too, paused or playing (dx.bi app).

## 2.38.2

- **Stream filters open again.** On title pages, the Sort, Quality, Language, Source and Provider buttons above the streams did nothing when clicked since 2.38.0. They open their menus again (dx.bi app and the Stremio Enhanced plugin).
- **TVs no longer seem to freeze when you come back to Home.** When Stremio has a new version, it shows a "Reload the user interface" bar at the bottom of the screen. On a TV the remote got stuck on that bar after watching something, so pressing Down did nothing. dx.bi TV and the phone apps now hide the bar, and Stremio's new version loads the next time you open dx.bi.
- **Phones play videos full screen.** Videos now start sideways and fill the screen, like Netflix. If you'd rather turn the player with your phone, switch on dx.bi settings → Player → **Turn with my phone**.
- **A better second try when a stream won't play.** When *Just press Play* moves on from a stream that wouldn't play, it now tries Dolby Vision releases last, because many phones and TVs can't decode them.
- **Windows: the video shows when you share the dx.bi window** in Discord or record it in OBS. The picture used to come out black. Thanks to @nxdii (#109).
- **No Next episode button on a finale.** The player only shows Next episode when there is one, and the end-credits button just skips the credits on the last episode. Thanks to @EskimoDev (#111).

## 2.38.1

- **The anime streaming servers are gone.** The Sub and Dub rows that 2.38.0 put at the top of anime stream lists, their player and their setting have been removed. Anime plays from your addons as before.

## 2.38.0

Stremio redesigned its Settings and title pages on 16 November. This release puts everything dx.bi adds back in place on the new pages, and makes big stream lists faster.

- **dx.bi's settings are back.** Stremio's new Settings page left nowhere for them, so every dx.bi option, theme and plugin had disappeared. Settings now has a **dx.bi** group in its menu: **Customise** (all of dx.bi's options in their groups, with search, applied as you change them), **Themes**, **Plugins** and **App** (updates, Discord, mpv, graphics, external player and cache folder). It's styled like Stremio's own pages.
- **Plugins you add work as before.** Switch them on and off, and the gear opens each plugin's own settings. **Browse community plugins** and **Browse community themes** sit at the top of their pages, next to Open folder.
- **Title pages keep dx.bi's extras on Stremio's new layout:** the clean stream list with sort and filters, Reviews with Rotten Tomatoes and Metacritic scores, Ends at, Hide, MyAnimeList and AniList buttons, and Download for a film, a stream, an episode or a whole season.
- **Big stream lists load as fast as Stremio's own.** A title with 500 streams used to freeze for about a second while dx.bi tidied every row; now rows off screen are left until you scroll to them and unchanged rows aren't redone. On The Shawshank Redemption (500 streams) the list is ready in 1.3 s instead of 2.1 s, and filters apply instantly. Playback starts as quickly as in Stremio.
- **Anime plays in the app from free streaming servers.** Anime episodes get Sub and Dub rows at the top of the stream list, which play inside dx.bi with no sign-in, addon or debrid. (Settings → dx.bi → Customise → Anime streaming servers.)

## 2.37.3

- **Smoother, cleaner TV navigation.** The ring around what the remote is on now has a dark edge inside it, so it's plain to see on white or very bright artwork. It's no longer cut off on cast and genre names, the IMDb score, the like and library buttons, See All, the calendar, Settings and filter buttons: where a box would cut it, the ring is drawn just inside instead. Moving up and down Home, each row settles just under the top bar with its heading in sight, instead of leaving the row above half under the bar.
- **The TV stream list no longer freezes while streams arrive.** Thanks to @EskimoDev (#106).
- **Subtitle style and font reach addon subtitles in the mpv player** on Windows (OpenSubtitles and dropped files). Thanks to @EskimoDev (#105).
- **The download arrow is back on each stream.** The clean stream rows hid it, so *Choose the source myself* pointed at a button that wasn't there. (#100)
- **MyAnimeList and AniList buttons on anime pages.** They open the title on those sites, to set its status, episodes and score. (#101)
- **Downloading a torrent no longer closes the phone app.** It crashed every time a torrent was picked to download.
- **Phones ask before playing a torrent.** With no streaming server, a torrent now asks *Play this torrent on your phone?* (Play, Always, or Cancel) instead of only explaining what's missing.
- **Zooming no longer pushes subtitles off the screen** on TV and phones. They keep their size and stay on the visible part of the picture.
- **HDR keeps its colours on Macs.** One video that failed to play used to send every later HDR video through the converter, which washes the colours out. Macs now play them directly, and only the video that fails is converted.
- **VLC keeps your place more reliably.** dx.bi now opens its own VLC window on a free port, so an open VLC or another program on port 9090 can't stop it reading where you are.
- Problem reports from the app include the end of mpv's own log (links and keys removed), so "Stream failed to load" says why.
- Episodes without a number no longer show "Snull Enull" or ". Title" on phones.

## 2.37.2

- **The intro shows on every computer.** On some graphics cards (seen with NVIDIA on Linux) the intro film played as four seconds of black, most noticeably on dx.bi on the web. dx.bi now checks the picture as the name should appear, and if the film comes out blank it shows the animated DX.BI instead. Everyone else still gets the film.

## 2.37.1

- **Signed out, dx.bi's addons come in dx.bi's order.** TMDB Collections, Anime Catalogs, Torrentio, OpenSubtitles and Streaming Catalogs, as on dx.bi's own account, and Stremio's other visitor addons (YouTube, WatchHub, Public Domain Movies) are taken out. Cinemeta and Local Files stay first: Stremio doesn't let them move. Visitors from 2.37.0 get the same tidy-up once.
- **Torrents on the web say what they need.** A browser can't download torrents, so on dx.bi on the web torrent streams are marked *Needs the app or debrid*, and picking one explains the two ways to watch it (the dx.bi app, or a debrid service in Torrentio) instead of failing in the player. The apps play torrents as before.

## 2.37.0

- **dx.bi works before you make an account.** Signed out (a new install, dx.bi on the web, or after signing out), dx.bi now sets itself up with the same addons as dx.bi's own setup: TMDB Collections, Anime Catalogs and Streaming Catalogs for Home's rows, and Torrentio for streams. No keys or debrid accounts are included. Each is added once, so one you remove stays removed. Signing in uses your account's own addons as before (none of these are added to it), and signing out sets them up again. Torrents play in the dx.bi app on computers, on TVs with *Play torrents on this TV*, and on phones with *Play torrents on this phone* or a streaming server; in a browser they need a streaming server.

## 2.36.1

- **Season packs from library addons on phones.** With a library addon like StremThru Store, an episode's stream list now also offers the matching file from your saved season packs, and it plays as that episode (your progress and Continue Watching stay the show's). A pack's own page lists its files as seasons and episodes, with extras under Specials. Thanks to @wsddssz (#82).
- **Torrents on phones explain themselves.** Without a streaming server, a torrent used to ask a question nobody could see, so the video just never started. The phone now says what's needed (a debrid stream, a streaming server, or *Play torrents on this phone*).
- **Links to another title play nowhere: they now open it.** Some addons list "streams" that are really links to another title's page. On TV they open that page, and phones leave them out of the stream list.
- **Customise Home covers every row Home shows**, including rows from addons with their own types when *Video rows only* is off.
- **Safer links on computers.** Links on title pages only leave the app as web or mail links, and the app window always stays on dx.bi.
- dx.bi says dx.bi: messages that named Stremio when they meant the app now say dx.bi. Stremio is still named where you sign in, since that's the account you use.

## 2.36.0

- **The phone's tab bar fits the screen.** dx.bi runs full screen on phones, so the tab bar sat right on the bottom edge, where rounded screen corners and the swipe-up strip cut into Home and Profile. It now keeps clear of both.
- **Library can be a tab on phones.** Turn on *Library in the tab bar* in dx.bi settings → Browsing & library, and Library sits beside Home, Discover and Search (also on the side when the phone is turned). It's off unless you switch it on; Profile → Library still works either way. (#90)
- **Every subtitle language on TV and phones.** The TV and phone player only got 45 subtitle files, so with lots of languages whole languages (Bulgarian, for one) were missing where the computer had them. Now every language is there: three files in your language and English, two in each other. It also waits for slower subtitle addons until the list stops growing (at most 4 seconds), even when subtitles start off. (#95)

## 2.35.1

- **dx.bi on the web has its settings.** In a browser (https://notdxbi.github.io/dxbi-web/), Settings now starts with dx.bi's own settings, grouped like the apps' and saved in that browser. Changes take effect straight away.
- **dx.bi on the web opens on dx.bi.** It now shows a dx.bi loading screen from its first frame (no glimpse of Stremio's), then the intro or a fade into Home. dx.bi also starts sooner there, and the "install a streaming server" bar no longer shows, since torrents need the dx.bi app.

## 2.35.0

- **Everyone keeps their own place.** When two viewers watch the same show or film, each now resumes where *they* left off, sees their own progress bar and episode in Continue Watching, and a shared title someone hasn't started stays out of their Continue Watching. Places sync between your devices with the rest of your viewers' things. Nothing changes if dx.bi has one viewer, and on the day you update everyone keeps the place they had.
- Every change to dx.bi is now checked automatically for the kind of mistake that once turned blur back on for TVs and Windows in 2.24, for the built-in look drifting from the theme file, and for version numbers out of step.

## 2.34.1

- **dx.bi works in a browser.** https://notdxbi.github.io/dxbi-web/ is dx.bi on the web: Stremio's open-source web app with dx.bi built in, for any computer, tablet or phone browser. It's Stremio's public release, which differs a little from web.stremio.com, so row titles and the player's title in the control bar now work on both. In a browser, debrid and direct streams play; torrents need the dx.bi app.

## 2.34.0

- **dx.bi for iPhone runs on iOS 18 and later** (it needed iOS 26). On iOS 18 to 25 the screens use frosted glass and standard buttons where iOS 26 has Liquid Glass; everything else is the same.

## 2.33.1

- **Trailer delay works.** Every choice used to end up at about the same time: the trailer only began loading once the delay was over, then YouTube took a few seconds to start, and the countdown restarted when the title's details arrived. Trailers now load quietly as soon as the hover card opens and show exactly when you chose, from the beginning. The choices are *As soon as it's ready* (about 4 seconds, as fast as YouTube can start one), 5, 8 and 12 seconds; if you had picked 1 or 3 seconds, you get the quickest.

## 2.33.0

- **Phone title pages need far less scrolling, like Netflix.** The picture is wide instead of tall, the story shows three lines (tap for the rest), and who's in it is one *Starring* line under it instead of a cast list at the very bottom. Episodes take two lines each and show their air date, so a whole season fits in about two swipes. Once the picture scrolls away, a solid bar with the title holds the back and cast buttons (they used to float over the episodes).
- **Phone Home shows more rows.** The Series, Films and Categories chips step aside while you scroll down and come back when you scroll up, the rows sit closer together, and titles without artwork get a proper card instead of a grey box.
- **Phone settings in sections.** dx.bi settings opens on a short list (Player, Home, Browsing & library, Episodes & skipping, Watch party, Intro & sounds), each on its own page, with two-line explanations. Options that only apply to the TV and computer are gone from the phone, and text written for a computer ("on this PC only") now reads right on phones and TVs.
- **Smoother TV.** Since 2.24 a broken style rule had brought back the blurred backgrounds TVs are meant to skip: every IMDb badge became an extra layer for the TV's graphics to draw. Fixing it cut those layers from 105 to 27, and hover cards now open without stutter (about 58 frames a second instead of 36 at Fire TV Stick speed). The same fix brings back the Windows workaround for scrolled panels leaving copies behind.
- **The TV remote moves through the profile menu on every page.** On the Settings page it was stuck on *Log in / Sign up*; now Up and Down go through every entry, and Back closes it.
- **A cleaner Settings page on computers.** Every toggle lines up on the right with the other controls, sections use the room there is, section titles are bold, and dx.bi's own section reads properly: the built-in look is named, About is laid out, and the plugin's description is short.
- **Rows named like Netflix:** *Popular Films* and *Featured Series* instead of *Popular - Movie* and *Featured - Series*.

## 2.32.0

- **Menus and pages appear finished.** The profile menu used to open with Stremio's four entries and then grow as dx.bi's were added a moment later; it now opens complete. Title pages did the same, with Reviews, Hide and *Ends at* arriving after the page and pushing the buttons down. dx.bi's parts now go in before the page is drawn.
- **Smoother scrolling and page changes on computers.** Scrolling no longer searches the whole page on every frame, and dx.bi's look uses Stremio's real class names on computers too (TVs have done this since 2.17), so switching pages takes less work.
- **The Library no longer freezes** when *Not watched* or *Watched* leaves nothing to show, for example after Trakt marks your whole library as watched (#80).
- **Back closes the profile menu on TV.** Opening the profile picture's menu with the remote left you stuck in it: Back now closes it and returns to the profile button.
- **Lite mode keeps the billboard still** on slower TV boxes. Its slow zoom kept a Fire TV Stick drawing about 20 frames a second even with nothing pressed, leaving less for the remote, and its pictures no longer hold extra graphics memory (a Fire TV Stick's graphics driver crashed dx.bi when memory ran low).
- **The TV remote no longer gets stuck after a dialog closes.** Closing one (such as *Set up Home → Not now*) could leave nothing selected that the arrows could move from, so the remote did nothing until dx.bi was restarted. The next press now starts on the billboard or the first title, and dx.bi's own dialogs hand the selection back to where it was.
- **Torrents download on Android phones.** *Download* now works on torrent streams too, through dx.bi's own torrent engine, not just debrid and direct links. Downloading continues in the background with its progress in a notification, and plays offline like any other download.
- **Downloads carry on after a restart on Android.** A download interrupted by an update, Android closing dx.bi or the phone restarting used to sit at *Downloading 0%*; it now continues as soon as dx.bi opens.
- **Downloaded films and episodes have subtitles on Android phones.** The subtitles saved with a download never loaded in the player, so the menu was empty.
- **A proper Android app icon.** Samsung phones showed dx.bi's icon shrunk inside a white frame; it now fills the shape your launcher uses (#81).
- The TV steps in the README now use the Downloader code **9614380** (#83).

## 2.31.2

- **Stream stats show your torrent connection limit.** The Peers line used to read "1 connected of 55 found", but 55 was never the number of peers found: it's how many connections Stremio's torrent profile allows (Default allows 55). It now reads "1 connected (limit 55)", and on the Default or Soft profile it points to *Settings → Streaming → Torrent profile*, where Fast (200) or Ultra fast (400) raises it. The profile applies to torrents opened after you change it, so start the video again afterwards. A torrent can only go as fast as the people sharing it can send, however fast your connection is; cached debrid streams don't depend on peers.

## 2.31.1

- **Downloads play straight from your computer.** On the desktop app, *Play downloaded* sent many files through the streaming server's converter, the same way an online stream is converted, so skipping through buffered while VLC played the same file smoothly. Stremio only plays a file directly when it's H.264, HEVC, VP8 or VP9 with no subtitle tracks inside, so AV1 releases and almost anything with built-in subtitles (most anime and Blu-ray releases) were converted on the fly. Downloads now play directly from the disk whenever this PC can decode them, and skipping is instant. Files it can't decode (DTS or AC3 sound, for example) are still converted.
- **Subtitles inside a downloaded video are kept.** They're copied out beside the video when a download finishes (and for downloads you already have, the next time dx.bi starts), so every language still shows in the subtitle menu, even offline.

## 2.31.0

- **Downloads, like Netflix.** Save films and episodes to watch without internet, in the dx.bi desktop app and the Android phone app. Films get a Download button, every episode gets a ⬇ button, and a season downloads with one press of *Download season*. You choose the quality each time (Best, 4K, 1080p, 720p or Smallest file), or once in Downloads → Settings, or choose the source yourself: on a computer, press ⬇ on any stream in the list; on a phone, use *Choose the source myself*. dx.bi checks each link first and skips debrid streams that aren't actually ready. Subtitles in your language and the artwork are saved too, and downloads play in dx.bi's own player with your progress kept, even with no connection at all.
- **The Downloads page** (desktop: profile menu → Downloads; phone: Profile → Downloads) groups downloads by title and shows progress, speed and space used, with pause, resume, retry, delete, and *Delete watched*. Its **Settings** tab sets the download folder (desktop) or phone storage/memory card (Android), the quality, whether watched downloads are deleted automatically (never, as soon as you finish one, or a day later), how many download at once (desktop) and Wi-Fi only (Android).
- On a computer, downloads are ordinary video files with their subtitles beside them (`Videos/dx.bi/<Title>/S01E01 - Episode.mkv`). They carry on after a dropped connection or a restart, keep the computer from sleeping while they run, and torrents download through dx.bi's streaming server.

## 2.30.0

- **Subtitles start in your language on TV and phones.** With *Subtitles when a video starts* on, dx.bi TV, the Android phone app and the iPhone app now switch on a subtitle in your Stremio subtitle language as the video starts, as the desktop app does. They used to always start with subtitles off (#56).
- **More subtitle languages on TV and phones.** Subtitle addons answer a moment after a video opens, and the TV and phone players only got what had arrived by then, often just English. They now wait up to 4 seconds for a subtitle in your language. OpenSubtitles' Brazilian Portuguese is now named, and counts as Portuguese (#56).
- **Finished episodes get their watched tag in mpv and VLC.** Closing an external player past the end credits (90%) now marks the episode watched, even if you skipped parts of it. Tracking also works for streams picked straight from a title's page. Built by osayed0001 (#70).
- **Phone apps keep your progress and pick the next episode.** A finished episode is marked watched, and its series page moves on to the next one, ready to play. On iPhone, watch progress is saved reliably, the lock screen and Control Centre show what's playing, and torrents play through a streaming server on your network. On Android phones, 4K no longer closes the page under the player, and Up Next no longer crashes. Built by osayed0001 (#73).

## 2.29.0

- **mpv and VLC keep your place.** Play something in an external player from the desktop app and dx.bi now saves your place every second: it shows in Continue Watching, the next Play resumes there, and anything you watch past 70% is marked watched and synced, just like Stremio's own player. Skipping ahead doesn't count as watching. A small pop-up shows the progress while you watch (✕ shrinks it to a pill), the player's window is named after what's playing, and closing dx.bi while the player is still open saves your place first. Works with dx.bi's External player setting and Stremio's "Play in external player". Built by osayed0001 (#69).
- **Discord status keeps up.** dx.bi sends Discord at most one status update every 4 seconds, which is all Discord accepts, so your status doesn't fall behind while watching (#71).

## 2.28.0

- **dx.bi for Android phones.** A new app made for phones and tablets: native screens, a player made for touch with picture-in-picture, downloads, Chromecast and other players. It installs next to dx.bi TV (`dxbi-mobile.apk`). Built by osayed0001 (#67).
- **dx.bi for iPhone.** dx.bi on iPhone (iOS 26 and later), in Apple's style with Liquid Glass, with a player that plays MKV, HEVC, Dolby and DTS, picture-in-picture, and downloads. Install it with SideStore, AltStore or Sideloadly (`dxbi.ipa`). Built by osayed0001 (#67).
- **Dropped subtitle files work on Windows.** SRT and VTT files dropped onto the player could be ignored when Windows didn't say what kind of file they were, or when they started with a byte order mark or a cue other than 1 (EskimoDev, #66).

## 2.27.0

- **Times match your device's clock.** The player clock, *Ends at* and episode air times now use the clock your computer or TV shows. Places that changed their clock rules, like British Columbia keeping summer time from November 2026, showed an hour out because the app's built-in time zone rules were older than your system's. Stremio Enhanced users still get the browser's time.
- **Choose where the streaming cache goes.** The desktop app now has *Cache folder* in Settings → dx.bi → About, under Streaming. Pick a folder on a bigger drive and new streams are cached there, with no restart needed. It also shows where the cache is now (#64).
- **Remove in Continue Watching works again.** It opened the series instead of removing the title (#61, fixed by EskimoDev in #63).
- **Video in Windows taskbar previews.** With mpv playing, the taskbar thumbnail and Alt+Tab showed a blank window. They now show the video (EskimoDev, #62).

## 2.26.2

- **Your accent colour stays by default.** Titles no longer recolour the page and player unless you turn on *Match each title's colours* in Settings under Look. If it was on, it goes back to off once with this update.
- **Viewers are more private.** A title that was watched but never saved to the library now goes to whoever plays it, instead of staying on the first viewer's Continue Watching too. Removing something from Continue Watching now only removes it for you, and no longer wipes another viewer's place.

## 2.26.1

- **File sizes are back in the stream list.** Addons that write sizes in GiB, like Meteor, showed no size at all, and sorting by size skipped them too.
- **Your subtitle language stays put.** dx.bi cleared the language in Stremio's settings every time it started. If you pick one now, it's kept on all your devices and the Subtitles option switches itself to match.
- **Trakt lists show on Home.** Rows are now judged by what's in them, so films and shows from addons with their own catalog types no longer get hidden.
- **IINA works as the external player on Mac.** If Stremio's external player isn't installed, dx.bi now says so instead of doing nothing.
- **Viewers stay apart better across devices.** A title watched on one device could land in the first viewer's Continue Watching on another. Every play is now noted, all devices agree who gets unclaimed titles, and an open window checks for changes when you come back to it.
- **Quicker response on more TVs.** Remote presses that arrive too late are now dropped on every TV, not just in Lite mode, and Lite mode also turns on for boxes with little memory for pages.
- **Better reports.** Report a problem now includes whether viewer sync is working.

## 2.26.0

- **Just press Play.** Turn it on in Settings under Player, and Play or an episode click starts the best stream straight away. dx.bi remembers what you choose for each series or everywhere, and you can cap the quality. It never picks a stream that would start a new debrid download or a cinema recording. A note in the player says what it picked, with a Change button (#55).
- **A clean stream list.** Each stream is now one simple row with its quality, type, provider, seeds, size and whether it's ready to play. The best match comes first, links out to rent or buy come last, and Stremio's old rows no longer flash up while a title opens.
- **If a picked stream won't play, dx.bi tries the next one.** Just press Play moves on to a different release by itself, up to twice, on desktop and TV. It also skips upscaled and 3D copies when a real one is there, and now works from the billboard and hover cards too.
- **Because you watched.** A new Home row based on what you watched last: popular titles in the same genres, or real recommendations if you add a TMDB key. Kids viewers don't get it.
- **Save my year.** Your stats can now be saved as a picture to share, with your hours, top titles and top genre. It stays on your device unless you share it.
- **Lite mode on dx.bi TV.** Slower boxes load fewer Home rows at once, skip hover cards and sharper posters, and ignore presses that arrive too late. It turns on by itself with 2 GB of memory or less, and can be set in Settings (#56).
- **Nightly check against Stremio.** A test now runs every night and opens an issue if a change to web.stremio.com breaks dx.bi.

## 2.25.0

- **Smoother 4K in the desktop app.** Chromium only held about 150 MB of a film, so high-bitrate 4K kept stalling with next to nothing loaded ahead. It now keeps much more. Seek previews also wait until 10 seconds are loaded, so they no longer compete with the film.
- **A proper phone layout upright.** Movie and series pages are tighter, so episodes and streams are much closer to the top. The top bar stays readable, See All sits at the edge, Search keeps your profile on screen, and the empty band above the bottom bar is gone.
- **Watch party roles.** The person who starts a party is the host, and only the host and mods can now play, pause and skip for everyone. Anyone else who tries goes straight back to the party. In the People list the host can make someone a mod, remove anyone, or choose *let everyone control* for a party of friends. Mods can remove viewers. If the host leaves, the mods carry on, and the host gets their role back on returning from the same device.
- **Parties can't be taken over.** New party codes are longer because they prove who the host is, and every message is signed, so a changed copy of the app can't pretend to be the host or pause everyone. A viewer can also only hold the party up for buffering a few times. Everyone needs 2.25.0 for the new codes. Older codes still work, with everyone in control.

## 2.24.0
- **Sound on every film and episode on phones.** Most phones have no Dolby or DTS decoder, so those films and episodes played in silence. dx.bi TV now decodes them itself when the device can't. Sound sent straight to an AV receiver works as before. The Audio list names each track's format, and a track that still can't play is listed with the reason. From Nathflix, thanks to Lavagnou.
- **Viewers stay the same on every device.** With two or more viewers, a title watched on the TV no longer turns up in the first viewer's Continue Watching on your computer. Viewers, who owns which title, hidden titles and Home layouts now follow your Stremio account. If you made the same person on two devices, they're joined by name. This uses a small dx.bi server: your Stremio login key is only used to check who you are and is never saved, and your parental PIN stays on each device. With one viewer nothing is sent. Turn it off with *Keep viewers the same on every device*. From Nathflix, thanks to Lavagnou.
- **A quicker Home on dx.bi TV.** Home used to load every row, which made it much heavier on long addon lists. It now loads the first rows, then more just ahead of the remote. Big soft shadows are gone on TV too, and row arrows are only measured for the row under the mouse, on every device. From Nathflix, thanks to Lavagnou.
- **A series opens on its episodes.** Continue Watching cards used to jump straight to the stream list of the last episode you watched. They now open the episode list, on the season you were watching, and My List does too. The play button on a Continue Watching card still picks up where you left off.
- **mpv on Linux under Hyprland, for those who want to try it.** Start dx.bi with `DXBI_MPV=1` and `--ozone-platform=x11`. It needs mpv installed. Thanks to cgngtr.

## 2.23.0
- **Colours from the title.** A title's page and its player take a colour from its artwork: Dune goes orange, Avatar blue. The main button, other accent-coloured buttons and the seek bar follow it, always in a shade white text can be read on. Black and white or very muted artwork keeps your accent colour, and so does the Mono accent. Switch it off with *Match each title's colours* in Look. It works on dx.bi TV too, including the seek bar.
- **dx.bi TV: trailers play inside dx.bi.** They used to flash the player screen and then open the YouTube app. Now they open straight in dx.bi's own full-screen trailer player. OK pauses, left and right skip 10 seconds, and Back returns to the title. The YouTube app is only used for the few trailers whose owners don't allow them to be played elsewhere.
- **dx.bi TV has dx.bi's player.** The plain Android controls are gone. The TV player is now laid out like the one on a computer: back and the clock at the top, the times and seek bar in your accent colour, play, 10-second skips and next episode on the left, the title in the middle, and stream stats, picture, speed, subtitles and audio on the right.
- **Subtitle timing on dx.bi TV.** Move subtitles earlier or later, a quarter of a second at a time, from the subtitles button.
- **Dialogue boost and Night mode on dx.bi TV.** The same sound modes as on a computer, under Picture & sound. Sound sent straight to an AV receiver as Dolby or DTS can't be changed.
- **Zoom on dx.bi TV.** 110%, 125%, 133%, and Remove black bars, which makes wide films bigger on screens wider than the film's file (Android 8 and later).
- **Up next on dx.bi TV.** A card with the next episode's picture counts down over the credits, and the next episode starts with the same release when dx.bi finds it.
- **Android phones.** The player turns upright, and the phone layout now works on its side too: text was tiny and the profile menu ran off the screen. Phones no longer mention "this TV" or the remote.
- **Watch party on dx.bi TV.** Start or join a party from the people button at the top, with the remote. Play, pause and jumps stay in sync with everyone, you follow the host to a new episode, and a Party button in the player shows the code and who's watching, and lets you leave.
- **dx.bi TV finds updates more reliably.** It used to check only on a full start, which can be days apart on a TV. It now also checks when you come back to it, at most every 6 hours, and still finds an update when GitHub's limit on update checks has been reached.
- **dx.bi TV: Update is the selected button.** The update message used to open on *Skip this version*, so pressing OK skipped it. After you allow dx.bi to install apps, the download now carries on by itself.
- **dx.bi TV: Up in Settings no longer skips rows.** After the page had scrolled, Up jumped past rows above the screen to the top bar.
- **dx.bi TV: Find streaming server lists the TV once.** A server on the TV itself used to show up twice.
- **Subtitle styles in the mpv player.** *Subtitle style* now changes the colours, outline, shadow and background in the built-in mpv player too, not only in the browser player. *Stremio default* puts your Stremio settings back. Thanks to EskimoDev (#46).
- **Your language on the billboard.** The billboard, hover cards and wide Continue Watching cards now use your own metadata addons, so an addon set to French shows French titles and descriptions. In a non-English interface the billboard also picks its titles from your addons. The billboard buttons are translated into French. In English the billboard still shows what's popular now. Thanks to EskimoDev (#52).

## 2.22.1
- **dx.bi's settings are back.** In 2.22.0 the dx.bi app and Stremio Enhanced refused all of dx.bi's settings because of one new option, so the Settings button disappeared. Your saved settings were kept and kept working. On dx.bi TV, *My List on Home* now shows as a normal choice.

## 2.22.0
- **Support dx.bi.** The dx.bi app has a *Support dx.bi* button in Settings → About, and dx.bi TV has a *Support dx.bi* row in Settings with a code to scan with your phone. dx.bi stays free.
- **dx.bi on Android phones fits upright.** The app is laid out at the phone's own width, so text and buttons are the normal size. The billboard shows in full with its logo and buttons centred, the tabs move to a bar at the bottom, and Discover and Library show three titles across.
- **Customise Home.** Move, hide or rename any Home row, whichever addon it comes from, from the profile menu (on TV, also in Settings). Saved per viewer.
- **My List on Home.** Your library as a row under Continue Watching, or separate rows for films and shows. Change it in dx.bi settings.
- **The time in the player.** The time now and when this ends show at the top right with the controls, on desktop and TV.
- **Sharper posters.** Bigger posters load when your screen can show them. On a TV only the title you're on is upgraded, and only the last few stay that way, so browsing stays quick.

## 2.21.3
- **dx.bi TV: Who's watching? works with the remote.** The remote skipped dx.bi's entries in the profile menu, so viewers couldn't be added on a TV, and with one viewer the picker never shows at start. The entries can be reached now, and *Who's watching?* is also in Settings. On its screen the selection starts on the current viewer, Back steps out, and in Manage viewers you can rename a viewer by choosing them and remove them with the Remove button.
- **dx.bi TV: Report a problem from the profile menu** opens the same remote-friendly dialog as Settings.
- **dx.bi TV: less lag on 4K TVs.** They drew the page at 3840 pixels, four times the work of 1080p, often with under 2 GB of memory. The page is now drawn at 1080p and scaled up. Videos still play at full resolution, in their own window.
- **dx.bi TV: lots of addons no longer hold up Home.** Every row used to be fetched at once when Home opened. Rows now load eight at a time, and wait while you're moving around.
- **dx.bi TV: no more dead end when no streaming server is found.** The message now offers *Play it on this TV* when a torrent is waiting, and mentions the Windows firewall.
- **dx.bi app: a warning when Stremio is slow to load.** Stremio's web app is downloaded from web.stremio.com at every start. If that takes more than 45 seconds, dx.bi says so instead of staying on a black screen, and offers to keep waiting or try again. The message closes by itself once Stremio appears.
- **Volume percentage in the player.** The volume shows as a number above the speaker button while you hover or drag the slider, or change the volume with the keyboard.
- **Custom subtitle fonts in the mpv player.** Pick from the list, or choose *Custom installed font* and type the name of a font installed on your computer, useful for Arabic and other non-Latin subtitles. Thanks to EskimoDev (#43).
- **Windowed mpv on Windows.** The picture no longer disappears behind a blank surface in a window, and the minimize, maximize and close buttons no longer flicker during playback. Thanks to EskimoDev (#42).

## 2.21.2
- **No more terminal windows flashing on Windows.** The dx.bi app's streaming server starts ffmpeg, ffprobe and other helpers in the background. On Windows each one opened a terminal window that flashed and closed. They now run hidden.
- **Volume boost up to 200% with mpv.** Stremio's volume slider goes to 200%, but the built-in mpv player stopped at 130%, so the slider snapped back. mpv now goes up to 200%, and dx.bi remembers a boosted volume for each viewer. Thanks to EskimoDev (#36).

## 2.21.1
- **Report a problem now points to #bug-reports.** After you send a report, dx.bi (app, plugin and TV) tells you to post your code in dx.bi's Discord **#bug-reports** instead of #help. The forum's guidelines now ask for that code instead of your system, version and player stats, which the report already carries.

## 2.21.0
- **Every viewer has their own library.** A new viewer in *Who's watching?* now starts with an empty Library and Continue Watching instead of seeing everyone else's. What a viewer adds or plays goes in their library only; everything that was already in your account stays with the first viewer. Removing a title (or dismissing it from Continue Watching) that someone else also has only takes it out of yours, and removing a viewer clears the titles only they had. Calendar, new episode badges, Airing this week and stats follow the viewer too. Addons stay shared. Two viewers watching the same title still share its progress: that's kept by the Stremio account.
- **dx.bi TV on phones and tablets: the keyboard opens again.** Tapping the email or password box on the login screen (or Search) did nothing on phones like the Galaxy S25: text boxes waited for the remote's OK button. A tap now types straight away; the remote works as before.
- **dx.bi TV: addons that set their own browser identity for a link** now have only theirs sent with it, not dx.bi's as well.

## 2.20.0
- **dx.bi TV plays the real intro.** TVs only showed a still "DX.BI" while dx.bi started, even with *Intro animation* and *Intro sound* on: the film was too heavy for the page on 2 GB sticks. The TV app now plays it itself, decoded in hardware, with its sound, your accent colour and Sound volume. OK or Back skips it. Needs the 2.20.0 TV app.
- **Picture-in-picture keeps playing while you browse** (dx.bi app). It used to close as soon as you left the player. Now it moves to a small window that stays on top, picking up from the same second, and you can browse, search and open other titles meanwhile. It works like Discord's pop-out stream: drag it anywhere, pull its corner to make it bigger or smaller, double-click (or ⤢) to go back to full size where it was, and hover it to play/pause or close it. Playing something else closes it. During a watch party, picture-in-picture works as before.
- **No more dead Cast button in the dx.bi app.** Stremio's Cast button needs Chrome's Google Cast, so in the desktop app (and on TV) it did nothing when clicked. It's hidden there now.

## 2.19.3
- **HEVC releases play as they are again, on Macs too.** When a converted copy of a failed release played, dx.bi remembered that this computer can't decode 10-bit HEVC and converted every HEVC release from then on, even when the first failure was Dolby Vision or the audio. On Macs, which play HEVC themselves, that made 4K and remux releases fail with *Error occurred when decoding* or *Video is not supported*. That memory is cleared, and Dolby Vision failures no longer set it.
- **"Play without converting".** When dx.bi converted a release before trying it and the converted copy fails, the error now offers to play it as it is. If it plays, dx.bi stops converting those releases.
- **Clearer message when the streaming server can't open a link.** Some sources (often on workers.dev) only answer browsers, so converting them can't work: dx.bi now says so instead of calling the file damaged.

## 2.19.2
- **dx.bi TV: torrents only play on the TV when you say so.** *Play torrents on this TV* is now off by default: torrents go through debrid (Real-Debrid, TorBox…) or a computer's streaming server. Picking a torrent with neither now asks: use a computer on your network, play it on this TV just this once, or cancel.
- **dx.bi TV: trailers open in the YouTube app.** They started, paused after a few seconds and dropped back out. Back returns to dx.bi.
- **dx.bi TV: updates install reliably.** An update is now checked after it downloads (every byte there, and really a dx.bi app) and downloaded again if it was cut short, and pressing *Update* twice no longer breaks it. This was the "There was a problem parsing the package" message.
- **dx.bi TV: dx.bi in Settings' list.** dx.bi's settings are now also at the end of Settings' own list (after Shortcuts), as well as at the top of General.
- **Interface sounds are off by default** on new installs. Switch them on in dx.bi settings → Intro & sounds.
- **The profile menu's dx.bi entries line up** with Stremio's own (their icons sat against the text).

## 2.19.1
- **Report a problem, from anywhere.** In the app and the plugin it's in your profile menu; on dx.bi TV it's at the top of *Settings*. Say what went wrong and dx.bi sends its developer the details that help fix it: version, device, settings, addon names, how many titles your library has, what each part is doing and recent errors. You get a short code to mention in Discord. No e-mail, passwords, keys or stream links are sent (links are cut down to the site's name).
- **The Calendar fills in when the TMDB addon is down or removed.** Shows added from the TMDB addon's rows now get their episodes from Cinemeta (found by their IMDb id), so they appear in the Calendar, new episode badges and Airing this week again.
- **dx.bi TV: Play torrents on this TV** can be switched off in dx.bi settings → Player, for anyone who only plays debrid streams (Real-Debrid, TorBox…) or wants torrents to go through a computer's streaming server.

## 2.19.0
- **dx.bi TV plays torrents by itself.** No computer and no streaming server needed: the TV downloads the episode or film in order, the part you're watching first, and plays it as it arrives. While it gets going the player shows how many peers it found and the speed. Jumping ahead works too: that part is fetched first. Only the file you're watching is downloaded, and it's deleted when you stop. A streaming server you've picked in *Settings* (dx.bi or Stremio on a computer) is still used when it's online.

## 2.18.1
- **The Calendar shows every show in your library.** Stremio's Calendar only gets episodes from Cinemeta, so shows added from other catalogs (the TMDB addon's rows, anime catalogs) never appeared, and a library full of them left the Calendar empty. dx.bi now adds their episodes to the month.
- **"Ends at" on films.** A film's page and its hover card show when it would finish if you started now (from where you stopped, if you're part way through).
- **A tidier Home for new accounts.** dx.bi's one-time offer to set up Home now adds Streaming Catalogs, Anime Catalogs (MyAnimeList's top series and top films, with anime search) and TMDB Collections (Popular and Top Rated). The Movie Database addon is no longer added: its rows repeated Cinemeta's, and it currently fails to install. Anime Catalogs' Popular rows and TMDB Collections' New Releases are left out, as they repeated the other rows. Accounts that already have these addons aren't changed.

## 2.18.0
- **Kids profiles.** In *Who's watching? → Manage viewers*, any viewer can be a kids profile: up to 7, up to 12 or up to 15. Only titles rated for that age show anywhere (Home, the billboard, Discover, Search, Library), and a title's page that isn't says so instead. Ratings come from film certificates (MPA, BBFC, FSK, ClassInd), Kitsu for anime, and TMDB for series when you've added a TMDB key. A title with no rating only shows when it's a family or children's title. Settings and Addons are hidden on kids profiles.
- **Parental PIN.** Set one in *Manage viewers*: it's asked for to leave a kids profile, to manage viewers, to open Settings or Addons from a kids profile, and to let a kid watch something not rated for them. Grown-ups can also mark a title *Allow for kids* on its page.
- **Hide titles.** Never want to see something again? Hide it from its hover card or its page and it's gone from every row, Search and Discover for that viewer. *Manage viewers → Hidden titles* brings it back.
- **dx.bi TV: Skip intro, recap and credits.** The TV player shows a *Skip* button during them (OK presses it), with the same times as the desktop player. *Skip automatically* in dx.bi settings works on TV too.
- **Phones: browse upright.** The Android app turns with your phone and lays dx.bi out as a column when it's upright. Videos still play sideways.
- **Windows: the picture comes back after leaving full screen.** On some PCs the video disappeared once you left full screen (the desktop showed through, often blue).
- **dx.bi TV finds a streaming server for torrents.** A TV has no streaming server of its own, so torrents showed "Error" in Settings and wouldn't play. *Settings → Streaming server for torrents → Find* looks for the dx.bi app or Stremio running on a computer on your network and switches to it in one press. Picking a torrent without a server offers the same search. Debrid streams still play without one.
- **Library and Discover filters work with the remote and the keyboard.** Each row of filters is its own row: left and right stay in it instead of dropping into the titles, up and down move between the rows, and down from the filters goes back to the column you left. Menus (All / Movie / Series, Discover's catalog and genre) open with OK, the arrows go through their choices, and the selection returns to the menu after you pick. A held Up stops at the first row of titles.
- **The end of a row in Library and Discover stays put** on TV, instead of jumping to a title in another row.
- **dx.bi TV: a cleaner selection outline.** The outline now follows each button's own shape (round buttons get a round outline), shows at once instead of fading in, and is no longer cut off around the sort buttons and the billboard's Play and More Info.
- **Windows: the mini player can be moved.** Drag it anywhere. Hovering over it shows play/pause and *Back to dx.bi*, and double-clicking it also goes back.
- **Anime titles no longer cover ratings printed on posters.** Posters from rating services (RPDB, Top Posters and the like) print IMDb and Rotten Tomatoes scores along the bottom, where the anime title strip used to sit.

## 2.17.0
- **dx.bi TV is much smoother.** Tested on a Fire TV Stick 4K: moving down Home's rows went from about 15 to 40 frames a second, sideways from about 45 to 56, and the long freezes (up to a second and a half) are gone. The first trip down Home no longer stalls while rows load, and pressing towards an edge with nothing there no longer hangs for half a second.
- **dx.bi TV: hover cards are back on by default.** A card opens when a title stays selected for a moment, and on TVs it fades in rather than unfolding. Switch it off in dx.bi settings → Hover cards & trailers.
- **dx.bi TV: rows glide sideways** to their next titles again (moving down the page still jumps, which keeps it quick).
- **dx.bi TV: Home's rows load as Home opens**, instead of one by one as you scroll to them.
- **dx.bi TV: Discover shows the selection ring** on the title you're on.
- **Up from the first row** reaches the billboard's buttons again whichever picture is showing, and on Search it reaches the search box and top bar.

## 2.16.0
- **One bar on Windows.** With the mpv player, the app no longer has a separate title bar above dx.bi's top bar: the minimise, maximise and close buttons sit at the right end of the top bar, and in the player they hide with its controls.
- **Move and resize the window like any other** (Windows): drag an empty part of the top bar to move it, double-click it to maximise or restore, pull a maximised window down to restore it, and resize from any edge or corner.
- **No more fullscreen button in the app's top bar**: it repeated the window buttons. F11 still toggles full screen, and the player keeps its own fullscreen button.
- **Titles on anime artwork.** Anime catalogs' cover art usually has no title on it, so dx.bi writes the name at the bottom of each card in Home and Search rows (switch it off in dx.bi settings → Look).
- **Discover no longer highlights its first title** when you arrive: a title only shows as selected once you pick one.
- **dx.bi is now licensed under the GNU GPL, version 3 or later.** You can still use, change and share it freely; shared copies must stay open source and keep the credit. Versions up to 2.15.9 stay MIT. See NOTICE.md.

## 2.15.9
- **dx.bi TV: the selection moves instantly.** Titles no longer grow, zoom and fade as you move, which left the previous title looking selected for a moment on slower sticks (Onn, Shield, Bravia). The selected title gets a ring in your Selection highlight colour.
- **dx.bi TV: holding a direction moves at a steady pace** and stops when you let go (the extra presses used to queue up and keep it going).
- **dx.bi TV: hover cards are off by default**, so browsing with the remote is about twice as light. Switch them back on in dx.bi settings → Hover cards & trailers.

## 2.15.8
- **The player's title no longer runs under the buttons.** It sits in the space between the left and right controls, shortens with "…" as that space shrinks (the episode name first), and steps aside when there's no room.
- **No more grey box behind the player's right-hand buttons** on Windows (and TVs): all the controls are see-through, like the rest of the bar.
- **The billboard fits smaller and shorter screens** (phones on their side, small windows): its label and logo no longer slide up under the top bar or off the screen. The logo shrinks first, then the description gets shorter, then it's left out on very short screens.

## 2.15.7
- **Library: Watched and Not watched now filter.** Stremio only reordered the list with them (watched titles first, or last), so watched titles still showed under Not watched. Now each shows only what it says, straight away when you switch, and says so when there's nothing to show.
- **Ratings on posters** and **New episode badges**: switching them off now clears every badge at once, including titles further along the rows.
- Checked every dx.bi setting in the app against what it should do (including Trailer delay: the trailer starts 0, 1, 3 or 5 seconds after the card opens, as set).

## 2.15.6
- **dx.bi TV: the remote moves freely past text boxes.** The keyboard used to open as soon as the selection reached a search box (Search, an episode list's search), and then it held on to the arrows. Now a text box is just a stop on the way; press OK on it to type, and Back closes the keyboard.
- **dx.bi TV: changes in dx.bi settings now take effect.** They were saved, but the TV never applied them (#14).
- **Selection highlight** (dx.bi TV, Settings → dx.bi settings → Look): white, your accent colour or yellow.

## 2.15.5
- **dx.bi TV no longer closes straight back to the home screen** on 2 GB sticks like the Chromecast with Google TV: the intro is a light logo animation on TVs, dx.bi TV runs a much smaller plugin (about 40% less to load), and the grey "play" icon at start is gone. If the TV still runs out of memory, dx.bi restarts its page instead of closing.
- **dx.bi TV is faster on Fire TV, Onn and other sticks**: rows jump to the next titles instead of gliding (your selection no longer disappears for a moment when you move quickly), and the slow billboard zoom, faded row edges and blurred backdrops are left out on TVs. Hover cards wait a moment longer, and their trailers are off by default on TVs (switch them on in dx.bi settings).
- **Easier with a remote**: a clear white ring shows what's selected (the top bar included), **See All** is at the end of every row, and choosing an actor or director shows their titles instead of opening the keyboard.
- **TV subtitles follow Stremio's subtitle settings** (size, colour, outline, background and position) instead of always white text on black boxes. The player's buttons show which one is selected, and the title no longer stays on screen after the controls hide.
- **dx.bi's settings are grouped** (Look, Home, Player, Subtitles…) **with a search box** in the app, and in sections on TV.
- **Windows: maximize, restore and full screen work with the mpv player.** The window opens properly maximized, Restore brings back its size, dragging no longer makes it grow, and the full screen button works, so **Esc leaves full screen instead of closing the video** (#6, #13).
- The app shows its window once dx.bi is ready, so plain Stremio no longer flashes up first.
- Hover cards: the title's own poster no longer shows around the edges of the card.

## 2.15.4
- **dx.bi is no longer listed twice under Settings → Plugins** after turning on Discord Rich Presence.
- **Discord shows one dx.bi activity**, not two identical ones, after Discord restarts or presence is switched off and on quickly.

## 2.15.3
- **Windows: dx.bi is back in the taskbar and Alt+Tab** while the mpv player is on (the window was left out of both).
- **Windows: no more "Streaming server is not available"** after the first-run question. The app now runs Stremio's streaming server by itself, like on macOS and Linux, so there's nothing to choose or install. If you picked Stremio Service before, it's still used while installed.
- **The intro follows Settings → Sound volume** instead of always playing at full volume.
- **Trailer delay**: choose how long a hover card waits before its trailer starts (right away, 1, 3 or 5 seconds).
- **Watch progress on TVs is kept** when Android restarts the page mid-video (common on low-memory sticks like Chromecast and Fire TV), and files with several audio tracks start in your audio language from Stremio's settings. Thanks @tanishvbuk (#9).
- **TV: trailers can no longer reach the app's settings.** Every call from the page to the app now needs a secret only dx.bi's page knows (#9).
- **Safer external players**: VLC's web remote gets a fresh password each time and only listens on your own computer, and only real web or file links are opened in mpv or VLC (#8).
- **Stremio Service's broken ffprobe on Windows is repaired** when dx.bi starts, and zooming out can no longer crash the app (#8).

## 2.15.2
- **Hover cards are clean in the app**: a grey band with the poster showing through sat above the card (most visible on Windows).
- **Library is calmer**: no ring, lift or pop-out card when you point at a title, just a gentle brighten.
- **The app's window buttons stay on top** of sheets like Reviews, and the watch party panel opens below the top bar instead of over the search box.
- Settings shows the dx.bi app's version as the Shell Version.
- **dx.bi has a Discord**: help, bug reports, release news and watch party codes at https://discord.gg/nnVBjqZ84F (also linked in Settings → dx.bi → About).

## 2.15.1
- **The app updates itself.** On Windows (installed version) and Linux, new versions download in the background and install when dx.bi restarts: no more downloading the app again. On a Mac, and with the portable Windows version, the update popup stays. This starts from the next update after 2.15.1, so install 2.15.1 once by hand.
- **Discord shows the time left and when you pause** again while watching with mpv (it stayed on a plain "Watching").
- Stremio's own Discord switch no longer shows in Settings next to dx.bi's.

## 2.15.0
- **Videos play in mpv inside the dx.bi app on Windows**, like Stremio's own app. Every format plays as it is (HEVC and 10-bit, Dolby Vision, AV1, DTS and TrueHD sound, MKV, the file's own subtitles) with hardware decoding: no more "Video is not supported", no converting, smooth seeking. Stremio's controls, menus and subtitles and all of dx.bi's player features stay on top. Picture enhancement (Anime4K and Sharpen) runs in mpv, and so do zoom, black-bar removal, Dialogue boost, Night mode and picture-in-picture. Switch it off under Settings → dx.bi → *Play videos with mpv*. Opening streams in VLC or the mpv app is still the External player setting.
- **The app opens the way you left it**: maximized, or at its last size and place (maximized the first time).
- **dx.bi TV no longer closes by itself** when the TV runs short of memory (seen on a Chromecast with Google TV): it starts its screen again, more lightly, and says so if it keeps happening.

## 2.14.3
- **"Play in external player" works.** Choosing VLC (or mpv / IINA on a Mac) under Stremio's Settings → Player now opens streams straight in that player, including Play, Continue Watching and the next episode. Before, the video started in the built-in player instead, and you had to wait for it to fail and press VLC every time.
- **Popups are a single card.** Every popup (updates, addons, plugin settings) drew a second, inset card inside the first, which looked cut off at the sides.
- **The app's update popup stays away after Ignore.** It used to come back on every launch, whatever you clicked (#6). It also no longer offers an update before its download is ready, which made Download fetch the version you already had.
- **"Check for updates" in the app's settings works.** Whenever an update existed, it said the check failed and to check your internet connection.

## 2.14.2
- **Smoother playback on Macs.** When a Mac can't play a file as it is, Stremio's streaming server converts it while you watch. It checks that the Mac's hardware video encoder works, but then kept converting on the processor anyway, which can't keep up with 4K HEVC releases on many Macs, so the video stuttered and froze. dx.bi now switches the hardware encoder on, once (you can still change it under Settings → Streaming → Transcode profile).
- After one HEVC release failed to play, dx.bi converted every HEVC release from then on, even when the failed file was simply broken. It now only does that once a converted copy has actually played.

## 2.14.1
- **No more double title bar in the dx.bi app.** On first launch, copying a Stremio Enhanced setup that had window transparency switched on gave the window its normal title bar plus a second one inside the page. The page now follows the window, and transparency isn't copied over (dx.bi's look isn't made for a see-through window).
- **A simpler install guide.** One-click downloads for Windows, Mac, Linux and TVs, with each step a newcomer meets on the way, including the security prompts Windows and macOS show.
- The app's downloads now have the same name in every release, so the links never change.

## 2.14.0
- **dx.bi TV.** dx.bi for Android TV and Google TV, made for the remote: the arrows move around, OK opens, Back goes back. Streams play in a TV player that handles MKV, HEVC, HDR and surround sound, with your addons' subtitles, and your watch progress is shared with every other Stremio app. dx.bi's settings have their own remote-friendly screen under Settings. It updates itself, and offers new versions of the app.
- With nothing selected yet, the first arrow press starts on what's actually showing, including a dialog over the page.

## 2.13.0
- **The dx.bi app.** dx.bi now also comes as its own desktop app for Windows, macOS and Linux, with everything built in: download, open, sign in. It's built on Stremio Enhanced, so it does everything Stremio Enhanced does. The first time it opens, it offers to copy your Stremio Enhanced sign-in, library, settings and plugins over. It downloads and updates Stremio's streaming server by itself, and its Discord status says "Watching dx.bi" with a link to get it.
- **Keyboard browsing.** Get around everything with the arrow keys. The pointer hides while you do, the title you land on previews just like a hovered one, and rows turn to their next page at the edge. Press ↓ on a preview to reach its buttons. Stremio's top bar, settings switches and player buttons, which the keyboard couldn't reach before, now can. Moving the mouse hands control straight back.
- **Keyboard in the player.** Enter steps into the controls and menus (speed, subtitles, audio and the rest), the arrows move between them, and Esc steps back out.
- **No more square outlines.** Whatever the keyboard selects looks the same as when the mouse points at it.
- The billboard no longer slides up when you move between Play and More Info, and holds still while one of them is selected.
- Every player button and icon is the same size.
- Hover cards open with corners that match the posters exactly.

## 2.11.0
- **Reviews on title pages.** Rotten Tomatoes and Metacritic scores now sit beside the IMDb rating, and a new *Reviews* button opens the critics' summary from Wikipedia, with a link to read more. No account or setup needed.
- **Optional free keys add more.** A TMDB key adds audience reviews; an MDBList key adds fresher scores, including Rotten Tomatoes audience, Letterboxd and Trakt. Paste them in dx.bi's settings. Each key is only sent to its own service.

## 2.10.7
- **Hover cards stay open after scrolling a row.** Once a row had been scrolled with the arrows or the wheel, pointing at a title made its card pop open and snap shut straight away.
- Releases now ship just the plugin and the installers; the theme is built into the plugin.

## 2.10.6
- **Every player button says what it is.** Hover any of Stremio's own player buttons (speed, cast, subtitles, audio, episodes, statistics, more options, back) and it shows its name.
- **No more giant arrow over the video on Windows.** The player's top-bar icons always stay small and let clicks through to the video.

## 2.10.5
- **Rows fade softly into the screen edges.** Titles that slide aside for a hover card, or peek in from a scrolled row, now fade out at the edge of the screen instead of being sliced off.
- **Continue Watching stays calm.** Its cards no longer open a hover card; they lift gently and show play and the remove tab.

## 2.10.4
- **Hover cards open without a single stutter.** Measured on a 165 Hz screen, the opening used to start with frames of 117, 45 and 40 ms; now every frame is about 6 ms. The causes, all fixed:
  - Several theme rules made the browser restyle the whole page whenever anything was hovered or added (`body:has(...)`, and `:hover`/`:focus` rules followed by `[class*=...]`). Hover effects now use variables set on the hovered element itself, and the plugin marks rows and cards with plain attributes instead of `:has()`.
  - The title's details and artwork are now fetched and decoded while the pointer rests, before anything moves, and the row is measured before the animation starts.
  - The poster no longer fades early, which briefly showed the layer underneath.
- **Titles cut off by the edge of the screen stay in their row:** no hover card pops out over the edge. Titles at either end of the screen grow inwards from their own edge.
- New screenshots and hover animation in the README.

## 2.10.3
- **Hover cards unfold smoothly.** The card opens out from the poster's own outline, with a soft glow in the title's colours, and the titles either side glide aside to make room (and back when it closes). Moving along a row, each card now opens exactly over its title instead of drifting.
- **Trailers full screen.** While a hover card's trailer plays, the new full-screen button carries on from the same moment, with sound, in dx.bi's own player: title art, Play and More info, pause, mute and a seek bar that fade away when the mouse is still. Esc closes it; Space, M and the arrow keys work too.
- **Continue Watching remove button.** It no longer hides under the "+N new episodes" badge (the badge steps aside on hover), and it's now a slim tab that opens out into *Remove*. Pointing at it never opens the hover card, and hover cards for Continue Watching titles have their own remove button.
- **Fixed a title's hover card sometimes not opening again** after you moved away while it was loading.

## 2.10.2
- **No more "streaming server isn't running" by mistake.** When a converted video failed, dx.bi could wrongly say the server wasn't running: it gave up after 2.5 seconds while the server was busy, or checked again when Stremio redrew its error box. It now waits longer, asks twice, and keeps the first answer it worked out.
- **Better advice for Windows error 3221225781.** The missing file isn't Media Foundation, as 2.9.6 said: Stremio Enhanced's own ffprobe only needs files every Windows has. The fix is Stremio Service, re-downloading ffmpeg/ffprobe, or updating a copy of ffmpeg you installed yourself (Stremio Enhanced uses it first).
- *Copy details* now includes the Windows build and processor type.

## 2.10.1
- **Never two billboards on Home.** If the plugin was updated or reloaded while Home's billboard was still loading, the old copy could add a second billboard above the new one. It now checks first and clears any leftover.
- New screenshots and short animations in the README.

## 2.10.0
- **Picture & sound panel** (the sliders button in the player):
  - remove black bars that are part of the video, measured from the picture, or zoom to 110%, 125% or 133%
  - Dialogue boost and Night mode, for 5.1 and stereo
  - subtitle sync: click the line you just heard
  - a second subtitle language at the top of the picture
- **Library sorting** — newest, oldest or top rated, plus a genre filter.
- **Watched titles** — optionally dim or hide them in Discover, Search and Home.
- **Next episode loaded early** — near the end, the same release is warmed up so it starts sooner (cached debrid links or your own streaming server only).
- **Subtitles on HDR** — optionally dimmed to grey.
- **Fixes** — subtitle style and font now reach addon subtitles; picture enhancement follows Stremio's Crop and Stretch; the player title no longer collides with buttons on narrower windows.

## 2.9.6
- **Recognises a Windows-only converter failure**: when Windows can't start the streaming server's converter because a system DLL is missing (error 3221225781, usually Media Foundation missing on Windows *N* editions), dx.bi says so and explains the fix (install the *Media Feature Pack*, or use *Stremio Service*).

## 2.9.5
- **Copy details** on the error screen when a converted video won't play: a short report of the streaming server's version and conversion settings, the file's formats and what the converter returned (no links, keys or titles), to paste into a GitHub issue.
- More reliable check of whether the converter worked: if the player's download records hide the result, dx.bi asks the server again itself.

## 2.9.4
- **Fixed conversion being skipped when you reopen the same release** (a common way to retry). Each visit to the player now checks again.
- **When a converted video still fails, dx.bi says why.** If Stremio's streaming server is set to convert with hardware acceleration (*Settings → Streaming → Transcode profile*), which often fails on a PC's graphics card or driver, there's a one-click **Convert without hardware acceleration**. If the server's converter produced nothing, it says so (restart Stremio Enhanced, or reinstall Stremio Service on Windows). Otherwise it's the file itself.

## 2.9.3
- **Flags show on Windows.** Windows has no flag emoji, so stream languages appeared as letters ("GB / JP / RU"). dx.bi now uses a small flag-only font (Twemoji Country Flags), so flags look the same on every system.
- **Fixed the streams list looking jumbled on Windows** (rows drawn over each other, Stremio's "Install addons" button showing through). Chromium on Windows can leave stale copies of a scrolled panel that has a blurred glass background, so on Windows those panels and menus now use solid backgrounds.

## 2.9.2
- **Fixed "Video is not supported" on Windows** (and other PCs without 10-bit HEVC decoding). Stremio only checks basic HEVC support, then sends 10-bit HEVC and Dolby Vision releases unconverted, which those PCs can't decode. dx.bi now has Stremio's streaming server convert them to H.264 when this PC can't decode them, and retries any video that fails the same way. New setting *Convert videos this PC can't play*: Auto (default), Always, or Never.
- **Uncached debrid releases explained.** Instead of the green "Torrent is being downloaded to debrid…" clip, dx.bi pauses it and says what's happening (still downloading, limit reached, access refused or failed), with *Pick another stream*.

## 2.9.1
- **Home shows only movie, series & anime rows** (new setting, on by default). Rows from addons that list other things, like a debrid account's downloads or YouTube channels, are hidden on Home and stay available in Discover.

## 2.9.0
- **Trailers in hover cards**: rest on a title and its trailer fades in, muted, with a speaker button for sound. It only appears once it's really playing, and stops the moment you move away.
- **Up next**: when the credits roll (taken from the skip data, otherwise the last 30 seconds), a Netflix-style card counts down to the next episode with its thumbnail and title. *Play now*, or *Watch credits* to stay. Pausing the video pauses the countdown. Replaces Stremio's own popup (choose 5–20 seconds, or Off to keep Stremio's).
- **Anime filler guide**: long anime get *Filler* and *Mixed* tags in the episode list, with filler dimmed (community lists from animefillerlist.com, matched strictly by title). **Skip filler** (off by default) lets Up next jump straight to the next canon episode and opens it with the same release, like binge watching.
- **New episode badges** on library shows with an episode you haven't seen since it came out, and an **Airing this week** row on Home with countdowns. Episode lists come from your own metadata addons (Cinemeta, TMDB, Kitsu…), checked every 6 hours.
- **Who's watching?**: add viewers (Netflix-style picker, shown at start once there's more than one). Each viewer has their own watch stats, volume/speed and watch-party name. Library and Continue Watching stay shared, because separate libraries need Stremio's own profiles, which Stremio limits to premium.
- **Your stats** (profile menu): time watched today, this week, month and year, streaks, a 30-day chart, most-watched titles and top genres, favourite time and day. Only time spent actually playing counts.
- **Remember volume & speed** between streams (per viewer). The watch party's small catch-up speed changes are never saved.
- **Keyboard**: 0–9 jump to 0–90% in the player (instead of Stremio switching tabs), and **?** shows every shortcut.
- dx.bi now keeps its own data (viewers, stats, preferences) in `dxbi-data.plugin.json` next to its settings, so it survives Stremio clearing its storage.
- **Theme built in**: the plugin now carries the dx.bi theme and uses it whenever no other theme is applied, so installing the plugin alone gives the whole look. Applying the theme file, or any other theme, takes over from it. The "Use the dx.bi theme?" prompt is gone.
- **One-click Home rows**: a fresh account gets one offer to add the free catalog addons dx.bi's Home uses (TMDB, Streaming Catalogs, Anime Catalogs, TMDB Collections). Also in *Addons → Order & backup*, with Undo.
- **When a video won't play**, dx.bi explains why under Stremio's error (streaming server not running, or a format this computer can't play) with *Pick another stream* and *Open in mpv/VLC* buttons.
- **Subtitles start off** (new setting, like Netflix). Stremio turned them on whenever a subtitle language was set, and Stremio Enhanced's embedded-subtitle loader forced English even when it wasn't.
- **Buffering spinner** in the player instead of the title logo.
- **Watch party**: everyone now hears when someone leaves the movie or comes back, not only when the host leaves. While you're out of what the party is watching, a **Back to …** button brings you straight back in (for the host too).
- **Fixed**: going back to Home (from Settings, Search…) froze the app for over a second; Home also kept doing needless work every fraction of a second while idle. Both gone.
- **Fixed**: *Airing this week* showed a show once per upcoming episode (three Cyberpunks). One card per show now, with "+2 more".
- **Fixed**: playback could freeze on "buffering" with plenty already loaded (a Chromium decoder stall). dx.bi notices and restarts it.
- **Fixed**: right-clicking a stream showed its menu underneath the streams below it.
- **Fixed on Windows**: applying a theme in Stremio Enhanced didn't load until a restart (Windows paths weren't turned into file links).

## 2.8.1
- **Fixed needing to press back twice** after opening a title from a hover card or the billboard. dx.bi now opens titles the same way Stremio's own links do, so the back arrow returns to where you were in one press (Home, Search and Library all checked).
- **Fixed the mouse wheel doing nothing while a hover card was open.** Scrolling over the card now scrolls the page (or the row, when you scroll sideways) and closes the card, like Netflix.

## 2.8.0
- **Everything in one plugin.** Features that used to need separate plugins are now built into dx.bi, written from scratch so nothing clashes:
  - **Skip Intro, Skip Recap, Skip Credits and Next Episode** buttons (Netflix-style, bottom right), with optional auto-skip for intros and recaps, or credits too. Times come from TheIntroDB for movies and series and AniSkip for anime (Kitsu titles are matched to MyAnimeList automatically). No API key and no analytics.
  - **Addon order & backup** on the Addons page: drag (or use the arrows) to reorder your addons, back them up to a file, restore from a backup, and undo the last change. Saved to your Stremio account; dx.bi keeps the previous list so a change can always be undone.
  - **Subtitle styles**: Netflix, bold outline, boxed, classic yellow or soft, plus five fonts. Stremio's own size and position settings still apply, and the styles carry over to the picture-enhancement subtitle layer.
  - **Picture-in-picture** button in the player.
- dx.bi's menus and dropdowns sit above everything on their own, so **Context Menu Fix is no longer needed**.
- If you use TheIntroDB, IntroDB, AniSkip, Stremio Addon Manager, Addon Organizer, Enhanced Video Player, Picture in Picture or Context Menu Fix, turn them off: dx.bi now does the same and you'd get duplicate buttons.

## 2.7.0
- **One-click setup**: on first start with the default look, dx.bi offers to switch on the dx.bi theme (once; it never replaces a theme you picked). The theme now declares the plugin as a requirement, so Stremio Enhanced won't apply it on its own and leave you with half a redesign.
- **Fixed themes only appearing after a restart on Linux and macOS.** Stremio Enhanced's Apply button points the stylesheet at a bare file path, which the app resolves as a web address. dx.bi now corrects the link, so any theme applies instantly.
- **Anime scores on posters and previews.** The Kitsu anime addon passes its own score in the IMDb field, so those badges used to say "IMDb" with a Kitsu number. They're now labelled **Kitsu** (in blue), and anime without any score gets one from Kitsu (kitsu: ids) or AniList (mal: ids), fetched in batches and cached for 3 days.
- **Open in mpv / VLC** button in the player (shown only when one is installed). It pauses Stremio, so your place is kept, and hands the stream to the external player. Handy for files that stutter or won't play in the app. New setting to hide it.
- Steadier access to Stremio's internal state: dx.bi keeps a working handle even on screens where Stremio Web drops `window.core`, so My List, watch party and previews don't silently stop.

## 2.6.0
- **Watch party**: watch in sync with friends. Start a party from the people button, send the code, and everyone's Stremio opens the same title, picking the same release from their own addons and debrid account (matched by torrent hash, then filename, then quality). Shared play, pause and seeking; everyone waits while someone buffers; follows the host to the next episode; chat and reactions. Stream links and API keys are never shared, and everything is end-to-end encrypted with the party code (AES-256-GCM) over public relays, including one on port 443 for strict networks. New settings: watch party on/off, follow the host, chat & activity in the player, sounds.
- **Fixed Anime4K and Sharpen turning the picture upside down** after the first frame. Shader settings carried over from the last step of one frame into the first step of the next, which flipped the picture and also weakened the Sharpen filter after Anime4K had run. Every step now starts from clean settings.

## 2.5.2
- Fixed dropdowns not changing anything when the **Context Menu Fix** plugin is installed: Discover type, catalog and genre, Library type, and the season picker. That plugin shows a copy of each open dropdown. Pressing on the copy made Stremio close the real one before your choice reached it. dx.bi now passes the choice straight to the real option.
- Those dropdown copies now match the width of their button instead of being capped at 125px.

## 2.5.1
- Fixed hover previews not opening when you moved quickly from one open preview to another title. The old card's close was cancelling the new card's open. The current preview now stays up until the next one replaces it, and still closes as soon as you leave the row.

## 2.5.0
- **Seek bar previews now work with real streams.** Most streams play through Stremio's local converter (the player only sees a `blob:` URL), so previews now use the streaming server's own thumbnail endpoint. A coarse-to-fine thumbnail strip builds quietly in the background (pausing while the film buffers), so hovering shows a nearby frame instantly and the exact frame a moment later.
- The preview checks the pointer's real position on every move.
- **Picture enhancement (upscaler)**: real-time WebGL2 processing with a small mpv user-shader runtime running bloc97's **Anime4K** v4 Restore + Upscale CNN shaders (quality and fast), plus AMD-style contrast-adaptive sharpening for live action. Auto picks per title. HDR10 is tone-mapped to match Stremio's own picture, native subtitles are redrawn on top, and it steps down automatically if frames start dropping. ✨ button in the player.

## 2.4.0
- **Seek bar previews**: point at the progress bar to see a thumbnail of that moment and its time, Netflix-style; works while dragging too. Frames are cached and only fetched when the cursor rests, to keep bandwidth low.
- Fixed the seek-bar knob sitting half its width to the right of the true position.
- Lighter fill from the playhead to the cursor; Stremio's small time tooltip is replaced by the preview card.
- **Time remaining**: the player clock counts down by default (click it to switch).
- **Next Episode** button on series, next to the other controls.

## 2.3.0
- **Stream sorting & filters** above every streams list: sort by addon order, best quality, most seeds, largest or smallest; filter by quality, language (from flags and release names), source, provider, ⚡ instant (cached debrid) and HDR/DV. Works with any stream addon, remembers your choices, and never moves Stremio's own elements (uses CSS order), so streams that arrive late slot in correctly.
- README: clear note that DX.BI is a reskin, not a streaming service; linked list of compatible plugins with credits.

## 2.2.1
- Billboard transitions reworked: only the pictures cross-fade; the old title fades out completely before the new one fades in, with no movement — text stays crisp instead of looking washed out mid-change. The outgoing picture keeps its slow zoom until it has faded (no jump).
- Genre / cast / director pills (details page and Discover panel): text is now optically centred.

## 2.2.0
- **New intro**: a pre-rendered cinematic film (logo drop-in → push-in → dive through a 3D tunnel of light ribbons → red light wash) with an original stereo score. Plays on the video decoder, so it's smooth even while the app loads (0 dropped frames in testing). Follows your accent colour; skip with Esc/Enter/click.
- **Interface sounds**: designed, synthesised sounds for tabs, opening titles, previews, My List, player controls, toggles and keyboard navigation, with a volume setting.
- **Works with your addons**: previews, ratings and artwork now come from the metadata your addons already provide (TMDB, anime, streaming catalogs…), with Cinemeta only filling gaps. Rating badges are skipped on posters that already show one (RPDB etc.). My List reflects the real library state.
- **Plugin compatibility**: stream-list plugins (Stream Quality Picker, Stream Keyword Filter, Stream Finder, FilterStreams) stack neatly with the streams panel; Enhanced Video Player's subtitle styling becomes a matching panel; Context Menu Fix no longer inflates the account menu; all skip-intro plugins get matching buttons.
- Billboard keeps rotating while you hover, and resumes cleanly when you come back to Home.
- Performance: removed every endlessly-running animation (static loading placeholders, GPU-only preview zoom); idle CPU on Home ~2% while the billboard animates, zero elsewhere.
- One-line installers for Windows (PowerShell) and Linux/macOS.

## 2.1.0
- Netflix-style animated intro (logo drop-in, push-in, light ribbons), optional synthesized sound.
- Redesigned hover preview: grows out of the poster, Play / My List / More info, rating, length, HD, genres.
- New player: ±10s buttons, centred title, play/pause feedback, dot-style speed picker, three-column subtitles panel with ticks.
- Fixed player menus not closing and the control bar overflowing on wide button sets.
- Settings refresh immediately after an update (no restart needed).
- Bounded metadata cache with expiry; each update step is isolated so one failure can't stop the rest.

## 2.0.0
- First public version: billboard, carousels, IMDb badges, wide Continue Watching, full page restyle.
