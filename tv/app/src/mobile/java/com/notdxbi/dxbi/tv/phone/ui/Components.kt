package com.notdxbi.dxbi.tv.phone.ui

import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.tween
import androidx.compose.foundation.ExperimentalFoundationApi
import androidx.compose.foundation.background
import androidx.compose.foundation.combinedClickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.KeyboardArrowRight
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalConfiguration
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import coil3.compose.AsyncImage
import com.notdxbi.dxbi.tv.phone.Title

val Gutter = 16.dp

/**
 * Poster sizing, matched to dxbi.zip on a phone (cards ~140 px, 14 px apart, 10 px corners) and to
 * Stremio's own phone app: about 2.6 posters across a row, so each one is an easy thumb target.
 * Grows with the screen (foldables/tablets) but never shrinks below 112dp.
 */
val PosterGap = 14.dp
val PosterShape = RoundedCornerShape(10.dp)
val PosterWidth: Dp
    @Composable get() {
        val screen = LocalConfiguration.current.screenWidthDp.dp
        return ((screen - Gutter) / 2.7f - PosterGap).coerceIn(112.dp, 180.dp)
    }

/** A placeholder that gently pulses while something loads */
@Composable
fun Modifier.shimmer(): Modifier {
    val pulse by rememberInfiniteTransition(label = "shimmer").animateFloat(
        initialValue = 0.10f,
        targetValue = 0.22f,
        animationSpec = infiniteRepeatable(tween(900), RepeatMode.Reverse),
        label = "shimmer",
    )
    return this.background(Color.White.copy(alpha = pulse))
}

/** A title's art, or its name on a dark card while there's none (or it hasn't loaded) */
@Composable
fun Art(url: String?, name: String, modifier: Modifier, shape: RoundedCornerShape = PosterShape) {
    // (no artwork: the name on a soft card, set like a title rather than a missing image)
    Box(modifier.clip(shape).background(androidx.compose.ui.graphics.Brush.verticalGradient(listOf(Dx.Raised, Dx.Surface))), contentAlignment = Alignment.Center) {
        Text(
            name,
            color = Dx.Muted,
            style = MaterialTheme.typography.titleSmall,
            textAlign = TextAlign.Center,
            maxLines = 4,
            overflow = TextOverflow.Ellipsis,
            modifier = Modifier.padding(10.dp),
        )
        if (url != null) AsyncImage(model = url, contentDescription = name, contentScale = ContentScale.Crop, modifier = Modifier.fillMaxSize())
    }
}

@OptIn(ExperimentalFoundationApi::class)
@Composable
fun PosterCard(title: Title, width: Dp = PosterWidth, onLongClick: (() -> Unit)? = null, onClick: () -> Unit) {
    val haptics = LocalHapticFeedback.current
    Art(
        title.art,
        title.name,
        Modifier
            .width(width)
            .aspectRatio(2f / 3f)
            .combinedClickable(
                onClick = onClick,
                onLongClick = onLongClick?.let { { haptics.performHapticFeedback(HapticFeedbackType.LongPress); it() } },
            ),
    )
}

@Composable
fun PosterPlaceholder(width: Dp = PosterWidth) {
    Box(Modifier.width(width).aspectRatio(2f / 3f).clip(PosterShape).shimmer())
}

/** A thin progress line, the way streaming apps show how far into something you are */
@Composable
fun ProgressLine(progress: Float, modifier: Modifier = Modifier) {
    Box(modifier.height(3.dp).background(Color.White.copy(alpha = 0.25f))) {
        Box(Modifier.fillMaxHeight().fillMaxWidth(progress.coerceIn(0.02f, 1f)).background(Dx.Accent))
    }
}

/** A Home row's heading, with See All when there's more (big enough to hit, as in Stremio's phone app) */
@Composable
fun RowHeader(title: String, onMore: (() -> Unit)? = null) {
    Row(
        Modifier.fillMaxWidth().heightIn(min = 44.dp).then(
            if (onMore != null) Modifier.combinedClickableCompat(onMore) else Modifier,
        ).padding(start = Gutter, end = 8.dp, bottom = 6.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Text(title, style = MaterialTheme.typography.titleLarge, color = Dx.Text, maxLines = 1, overflow = TextOverflow.Ellipsis, modifier = Modifier.weight(1f))
        if (onMore != null) {
            Text("SEE ALL", style = MaterialTheme.typography.labelLarge, color = Dx.Muted, modifier = Modifier.padding(start = 12.dp))
            Icon(Icons.AutoMirrored.Filled.KeyboardArrowRight, contentDescription = "See all", tint = Dx.Muted)
        }
    }
}

@OptIn(ExperimentalFoundationApi::class)
private fun Modifier.combinedClickableCompat(onClick: () -> Unit) = this.combinedClickable(onClick = onClick)

/** A titled row of posters, or placeholders while it loads */
@Composable
fun PosterRow(title: String, items: List<Title>, loading: Boolean = false, onMore: (() -> Unit)? = null, onLongClick: ((Title) -> Unit)? = null, onOpen: (Title) -> Unit) {
    Column(Modifier.padding(bottom = 26.dp)) {
        RowHeader(title, onMore)
        LazyRow(contentPadding = PaddingValues(horizontal = Gutter), horizontalArrangement = Arrangement.spacedBy(PosterGap)) {
            if (items.isEmpty() && loading) items(5) { PosterPlaceholder() }
            items(items, key = { "${it.type}:${it.id}" }) { t ->
                PosterCard(t, onLongClick = onLongClick?.let { { it(t) } }) { onOpen(t) }
            }
        }
    }
}

/** IMDb's yellow badge with the rating */
@Composable
fun ImdbBadge(rating: String) {
    Row(verticalAlignment = Alignment.CenterVertically) {
        Text(
            "IMDb",
            color = Color.Black,
            fontWeight = FontWeight.Black,
            fontSize = 10.sp,
            modifier = Modifier.clip(RoundedCornerShape(3.dp)).background(Dx.Imdb).padding(horizontal = 4.dp, vertical = 1.dp),
        )
        Spacer(Modifier.width(5.dp))
        Text(rating, color = Dx.Text, style = MaterialTheme.typography.labelMedium)
    }
}

/** Darkens the bottom of art so text over it reads */
fun bottomScrim(strength: Float = 0.92f) = Brush.verticalGradient(0.35f to Color.Transparent, 1f to Color.Black.copy(alpha = strength))

/** A viewer's round badge: their colour and first letter */
@Composable
fun ViewerBadge(name: String, colour: String?, size: Dp = 30.dp) {
    val tint = colour?.let { runCatching { Color(android.graphics.Color.parseColor(it)) }.getOrNull() } ?: Dx.Accent
    Box(Modifier.size(size).clip(RoundedCornerShape(size / 5)).background(tint), contentAlignment = Alignment.Center) {
        Text(name.take(1).uppercase(), color = Color.White, fontWeight = FontWeight.Black, fontSize = (size.value * 0.45f).sp)
    }
}

@Composable
fun Dot() = Box(Modifier.padding(horizontal = 6.dp).size(3.dp).clip(CircleShape).background(Dx.Muted))

/** The cast button (Google's own: it opens the device list, and shows when one is connected) */
@Composable
fun CastButton(modifier: Modifier = Modifier) {
    val context = androidx.compose.ui.platform.LocalContext.current
    // (no button without Google Play services: nothing to cast with)
    val available = androidx.compose.runtime.remember { com.notdxbi.dxbi.tv.Cast.context(context) != null }
    if (!available) return
    androidx.compose.ui.viewinterop.AndroidView(
        factory = { ctx ->
            androidx.mediarouter.app.MediaRouteButton(android.view.ContextThemeWrapper(ctx, androidx.mediarouter.R.style.Theme_MediaRouter)).also {
                com.google.android.gms.cast.framework.CastButtonFactory.setUpMediaRouteButton(ctx, it)
            }
        },
        modifier = modifier.size(48.dp),
    )
}
