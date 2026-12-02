"""VJ Studio Theme & Multi-Hue Engine integration for Home Assistant."""

from __future__ import annotations

from pathlib import Path
import shutil

from homeassistant.components.frontend import add_extra_js_url
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant

from .const import (
    DOMAIN,
    JS_FILENAME,
    STATIC_URL_PATH,
    THEME_FILENAME,
    VERSION,
)

try:
    from homeassistant.components.http import StaticPathConfig

    HAS_STATIC_PATH_CONFIG = True
except ImportError:
    HAS_STATIC_PATH_CONFIG = False


def _install_theme_file(src: Path, dst_dir: Path, dst_file: Path) -> None:
    """Copy the bundled VJ Studio theme YAML into /config/themes/."""
    if not src.exists():
        return
    dst_dir.mkdir(parents=True, exist_ok=True)
    shutil.copy2(src, dst_file)


async def async_setup(hass: HomeAssistant, config: dict) -> bool:
    """Set up the VJ Studio component (YAML fallback if needed)."""
    hass.data.setdefault(DOMAIN, {})
    return True


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Set up VJ Studio from a config entry."""
    data = hass.data.setdefault(DOMAIN, {})
    integration_dir = Path(__file__).parent

    if not data.get("static_registered"):
        www_dir = integration_dir / "www"
        if HAS_STATIC_PATH_CONFIG:
            await hass.http.async_register_static_paths(
                [StaticPathConfig(STATIC_URL_PATH, str(www_dir), cache_headers=False)]
            )
        else:
            hass.http.register_static_path(
                STATIC_URL_PATH, str(www_dir), cache_headers=False
            )

        add_extra_js_url(hass, f"{STATIC_URL_PATH}/{JS_FILENAME}?v={VERSION}")
        data["static_registered"] = True

    src_theme = integration_dir / "themes" / THEME_FILENAME
    themes_dir = Path(hass.config.path("themes"))
    dst_theme = themes_dir / THEME_FILENAME
    await hass.async_add_executor_job(_install_theme_file, src_theme, themes_dir, dst_theme)

    if hass.services.has_service("frontend", "reload_themes"):
        await hass.services.async_call("frontend", "reload_themes", blocking=False)

    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Unload a config entry."""
    return True
