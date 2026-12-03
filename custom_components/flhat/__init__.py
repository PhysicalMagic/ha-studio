"""FLHAT (Florian Home Assistant Theme) integration for Home Assistant."""

from __future__ import annotations

import json
from pathlib import Path
import shutil
from typing import Any

import voluptuous as vol

from homeassistant.components import frontend, panel_custom, websocket_api
from homeassistant.components.frontend import add_extra_js_url
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.storage import Store

from .const import (
    DOMAIN,
    EVENT_CONFIG_UPDATED,
    JS_FILENAME,
    LEGACY_STORAGE_KEY,
    PANEL_JS_FILENAME,
    PANEL_URL_PATH,
    STATIC_URL_PATH,
    STORAGE_KEY,
    STORAGE_VERSION,
    THEME_FILENAME,
    VERSION,
)

try:
    from homeassistant.components.http import StaticPathConfig

    HAS_STATIC_PATH_CONFIG = True
except ImportError:
    HAS_STATIC_PATH_CONFIG = False


def _install_theme_file(src: Path, dst_dir: Path, dst_file: Path) -> None:
    """Copy the bundled FLHAT theme YAML into /config/themes/."""
    if not src.exists():
        return
    dst_dir.mkdir(parents=True, exist_ok=True)
    shutil.copy2(src, dst_file)


def _read_legacy_storage(legacy_path: Path) -> dict[str, Any] | None:
    """Read legacy vj_studio_config storage file for seamless migration."""
    if not legacy_path.exists():
        return None
    try:
        raw = json.loads(legacy_path.read_text(encoding="utf-8"))
        if isinstance(raw, dict):
            payload = raw.get("data")
            if isinstance(payload, dict):
                return payload
    except Exception:  # noqa: BLE001
        return None
    return None


@websocket_api.websocket_command(
    {
        vol.Required("type"): "flhat/get_config",
    }
)
@callback
def ws_get_config(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Return the stored FLHAT configuration."""
    data = hass.data.get(DOMAIN, {})
    config = data.get("config")
    connection.send_result(msg["id"], {"config": config, "version": VERSION})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "flhat/save_config",
        vol.Required("config"): dict,
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_save_config(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Persist updated FLHAT configuration and presets."""
    domain_data = hass.data.setdefault(DOMAIN, {})
    store: Store = domain_data["store"]
    new_config = msg["config"]
    domain_data["config"] = new_config
    await store.async_save(new_config)
    hass.bus.async_fire(EVENT_CONFIG_UPDATED, {"version": VERSION})
    connection.send_result(msg["id"], {"ok": True, "config": new_config})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "flhat/reset_config",
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_reset_config(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Clear stored FLHAT configuration back to defaults."""
    domain_data = hass.data.setdefault(DOMAIN, {})
    store: Store = domain_data["store"]
    domain_data["config"] = None
    await store.async_remove()
    hass.bus.async_fire(EVENT_CONFIG_UPDATED, {"version": VERSION, "reset": True})
    connection.send_result(msg["id"], {"ok": True})


async def async_setup(hass: HomeAssistant, config: dict) -> bool:
    """Set up the FLHAT component."""
    hass.data.setdefault(DOMAIN, {})
    return True


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Set up FLHAT from a config entry."""
    data = hass.data.setdefault(DOMAIN, {})
    integration_dir = Path(__file__).parent

    if "store" not in data:
        store: Store = Store(hass, STORAGE_VERSION, STORAGE_KEY)
        data["store"] = store
        loaded = await store.async_load()
        if loaded is None:
            legacy_path = Path(hass.config.path(".storage", LEGACY_STORAGE_KEY))
            migrated = await hass.async_add_executor_job(_read_legacy_storage, legacy_path)
            if migrated is not None:
                loaded = migrated
                await store.async_save(migrated)
        data["config"] = loaded

    if not data.get("ws_registered"):
        websocket_api.async_register_command(hass, ws_get_config)
        websocket_api.async_register_command(hass, ws_save_config)
        websocket_api.async_register_command(hass, ws_reset_config)
        data["ws_registered"] = True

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

    if not data.get("panel_registered"):
        await panel_custom.async_register_panel(
            hass,
            webcomponent_name="flhat-panel",
            frontend_url_path=PANEL_URL_PATH,
            sidebar_title="FLHAT",
            sidebar_icon="mdi:layers-outline",
            module_url=f"{STATIC_URL_PATH}/{PANEL_JS_FILENAME}?v={VERSION}",
            require_admin=True,
            config={"version": VERSION},
        )
        data["panel_registered"] = True

    src_theme = integration_dir / "themes" / THEME_FILENAME
    themes_dir = Path(hass.config.path("themes"))
    dst_theme = themes_dir / THEME_FILENAME
    await hass.async_add_executor_job(_install_theme_file, src_theme, themes_dir, dst_theme)

    if hass.services.has_service("frontend", "reload_themes"):
        await hass.services.async_call("frontend", "reload_themes", blocking=False)

    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Unload a config entry."""
    data = hass.data.get(DOMAIN, {})
    if data.get("panel_registered"):
        try:
            frontend.async_remove_panel(hass, PANEL_URL_PATH)
        except Exception:  # noqa: BLE001
            pass
        data["panel_registered"] = False
    return True
