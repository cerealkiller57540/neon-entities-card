<div align="center">

<img src="https://raw.githubusercontent.com/cerealkiller57540/neon-entities-card/main/images/logo.png" alt="Neon Entities Card" width="480">

**An entities card for Home Assistant with neon controls for switches, covers, climates, numbers and sensors, and rows that light up when something needs attention.**

[![HACS Custom][hacs-badge]][hacs-url]
[![Release][release-badge]][release-url]
[![Validate][validate-badge]][validate-url]
[![License: MIT][license-badge]][license-url]

[![Open your Home Assistant instance and open this repository in HACS.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=cerealkiller57540&repository=neon-entities-card&category=plugin)

<img src="https://raw.githubusercontent.com/cerealkiller57540/neon-entities-card/main/images/main.gif" alt="Neon Entities Card in the shutter row style: the slats of the living room shutter go down and up behind its row, the open gate is amber, the lamp turns green when on, and the smoke detector battery row is red" width="440">

</div>

A drop-in replacement for the built-in entities card. Each row picks its control from the entity's domain: a neon toggle for switches, open / stop / close buttons and a position bar for covers, − / + steppers for climates and numbers, a state badge for binary sensors, a glowing value for sensors. The header uses the same neon title engine as [neon-markdown-card](https://github.com/cerealkiller57540/neon-markdown-card), so both cards sit side by side with matching titles.

*Screenshot taken with made-up entities and the Neo Tokyo theme, using the shutter row style (`row_style: shutter`). Leave that option out for the classic rows.*

## ✨ Features

- **One control per domain**: `switch`, `light`, `input_boolean` (toggle), `cover` (buttons and position bar), `climate`, `number`, `input_number` (steppers), `binary_sensor` (state badge by device class: door, window, garage door, moisture…), `sensor` (value with unit).
- **Thermostats at a glance**: − / + buttons, the target tinted by the current mode, and a small gauge comparing the room with the target. With a heat/cool range, both limits are shown and move together.
- **Alerts**: a row turns red and pulses when a smoke, leak, gas, CO, problem, heat or cold sensor is `on`, or when a battery sensor drops below `battery_threshold`. Add your own rule per row with `alert_state`, `alert_below` or `alert_above`, or switch it off with `alert: false`.
- **`status_entity`**: show a second entity on the same row, for example the contact sensor next to the gate switch that opens it.
- **`tap_action: impulse`**: for momentary relays (gates, garage openers), the toggle turns on and back off after `impulse_duration` ms.
- **Shutter row style** (`row_style: shutter`): the slats of a cover follow its position behind the row, each state is written in plain text under the name (*Window open*, *Shutter 45 %*), and what is open turns amber.
- **Neon header and footer**: icon, glow, two-colour gradient, flicker; optional footer line.
- **Entry cascade**: rows slide in one after the other when the card appears.
- Inherits your theme colours by default. Looping decorations are switched off on phones and tablets to save battery.
- **Visual editor**.

## 📦 Installation

### HACS (recommended)

1. Click the **Open in HACS** button above, or add this repository as a custom repository in HACS (category **Dashboard**): `https://github.com/cerealkiller57540/neon-entities-card`.
2. Download **Neon Entities Card**.
3. Reload your browser.

### Manual

1. Copy [`dist/neon-entities-card.js`](dist/neon-entities-card.js) to `config/www/neon-entities-card/`.
2. Add a dashboard resource: URL `/local/neon-entities-card/neon-entities-card.js`, type **JavaScript module**.

## 🚀 Usage

This is the configuration of the screenshot above.

```yaml
type: custom:neon-entities-card
row_style: shutter
header:
  title: HOME CONTROL
  icon: mdi:home-lightning-bolt
  glow: true
  gradient: true
footer:
  enabled: true
  text: HOME · NEON ENTITIES CARD
entities:
  - entity: switch.gate
    name: Gate
    icon: mdi:gate
    status_entity: binary_sensor.gate_contact
    tap_action: impulse
  - entity: binary_sensor.garage_door
    name: Garage door
  - type: divider
  - entity: cover.living_room_shutter
    name: Living room
    status_entity: binary_sensor.living_room_window
  - entity: cover.kitchen_shutter
    name: Kitchen
  - type: divider
  - entity: switch.desk_lamp
    name: Desk lamp
    icon: mdi:desk-lamp
  - entity: climate.bedroom
    name: Bedroom AC
  - type: divider
  - entity: sensor.outdoor_temperature
    name: Outdoor
  - entity: sensor.smoke_detector_battery
    name: Smoke detector battery
```

## ⚙️ Options

**Card**

| Option | Default | Description |
|---|---|---|
| `entities` | **required** | List of rows (see below) |
| `header` / `footer` | — | See below |
| `color_primary` / `color_accent` | theme | Main and accent colours |
| `name_color` / `value_color` / `icon_color` | theme | Text and icon colours |
| `card_bg` / `bg_blur` | theme | Card background and backdrop blur |
| `use_theme_card` | `false` | Let the theme's own card style win |
| `pulse_active` | `true` | Active icons breathe |
| `value_glow` | `true` | Glowing values |
| `flash_on_change` | `false` | Flash a row when its state changes |
| `row_style` | — | `shutter` = each row shows its state in plain text, covers draw their slats behind the row. Empty = classic rows |
| `show_label` | `false` | Show the domain label under each name |
| `ctrl_width` / `ctrl_align` | `12` / `center` | Width and alignment of the control column |
| `alerts` | `true` | Enable alert rows |
| `battery_threshold` | `20` | Battery level (%) that raises an alert |
| `alert_color` / `alert_period` | theme error colour / `2.8` | Alert colour (hex or `var(--x)`) and pulse period (s) |
| `alert_glow` / `alert_bg` / `alert_name_white` | `1` / `0.08` / `false` | Alert glow strength, background opacity, keep the name white |
| `enter_anim` | `true` | Entry cascade |
| `enter_spread` / `enter_min` / `enter_dur` / `enter_dx` | `360` / `50` / `0.38` / `10` | Total spread (ms), minimum step (ms), row duration (s), slide distance (px) |

**`header:`**

| Option | Default | Description |
|---|---|---|
| `enabled` | `true` | Show the header |
| `title` / `icon` | — | Title text and `mdi:` icon |
| `title_size` / `font` / `font_weight` / `letter_spacing` | theme | Title font |
| `uppercase` / `italic` | — | Text style |
| `color` / `icon_color` / `icon_size` | theme | Colours and icon size |
| `glow` / `glow_color` / `glow_size` | — / primary / `12` | Neon glow |
| `icon_glow_size` | `glow_size` | Header icon glow radius, independent of the title glow — a larger value spreads the halo thinner and keeps thin icons crisp. `0` = no icon glow |
| `icon_glow_color` | `glow_color` | Icon glow colour |
| `title_shadow` | — | Raw `text-shadow`, replaces `glow` |
| `gradient` / `gradient_from` / `gradient_to` | — | Two-colour gradient text |
| `flicker` | `false` | Neon flicker |

**`footer:`** `enabled`, `text`.

**Per row** (`entities:`)

| Option | Description |
|---|---|
| `entity` / `name` / `icon` | Entity, display name, `mdi:` icon |
| `secondary_info: state` | Show the state under the name |
| `decimal_places` | Rounding for numeric values |
| `status_entity` / `status_decimal_places` | Second entity shown on the same row |
| `tap_action: impulse` / `impulse_duration` | Momentary toggle, back off after N ms (default `500`) |
| `alert` | `false` disables the alert for this row |
| `alert_state` | State (or list of states) that raises an alert |
| `alert_below` / `alert_above` | Numeric thresholds that raise an alert |
| `type: divider` | A separator line instead of an entity |

## ❓ FAQ

**Why is my door sensor not red when it is open?** Only danger device classes (smoke, moisture, gas, carbon monoxide, safety, problem, battery, heat, cold) alert on their own. For anything else, add `alert_state: 'on'` to the row.

**Which languages are supported?** English and French. The editor and the card texts follow your Home Assistant language: French if it is French, English otherwise. Reload the page after changing the language. Every option can also be set in YAML.

**Which theme is in the screenshots?** Neo Tokyo, the author's own dark theme (not published). The card works with any theme.

## 🌃 More neon cards

## 🔤 Fonts and privacy

The Orbitron font is embedded in `dist/neon-entities-card.js` (Latin subset, WOFF2, unmodified from Google Fonts). The card makes **no request to Google Fonts** or any other third-party server. Orbitron is licensed under the SIL Open Font License 1.1, see [NOTICE.md](NOTICE.md).

## 🧱 How this repository is built

`dist/neon-entities-card.js` is the file HACS installs. It is built from the version running on the author's own Home Assistant: personal defaults are replaced with neutral ones, the version number is stamped, and the build stops if a local IP address or a token is found. That working copy is not published; bugs and suggestions are welcome as issues.

This card is part of a family. See the full collection at [**Home-Assistant-Neon-Cards**](https://github.com/cerealkiller57540/Home-Assistant-Neon-Cards).

---

## 🐾 Support this project

If you enjoy these cards, please consider donating to **Quatre Pattes**, an animal rescue organization.

[![Sauver des animaux](https://img.shields.io/badge/🐾%20Sauver%20des%20animaux-Faire%20un%20don-ff69b4?style=for-the-badge)](https://www.four-paws.org/)

> 💛 No need to support me — just help the animals. Thank you!

---

## 🤝 Contributing

1. Fork the repo
2. Create your branch: `git checkout -b feature/my-card`
3. Commit and push
4. Open a Pull Request

---

## 📄 License

[MIT License][license-url]

[hacs-badge]: https://img.shields.io/badge/HACS-Custom-orange.svg?style=for-the-badge
[hacs-url]: https://hacs.xyz
[release-badge]: https://img.shields.io/github/v/release/cerealkiller57540/neon-entities-card?style=for-the-badge
[release-url]: https://github.com/cerealkiller57540/neon-entities-card/releases
[validate-badge]: https://img.shields.io/github/actions/workflow/status/cerealkiller57540/neon-entities-card/validate.yml?branch=main&label=HACS&style=for-the-badge
[validate-url]: https://github.com/cerealkiller57540/neon-entities-card/actions/workflows/validate.yml
[license-badge]: https://img.shields.io/github/license/cerealkiller57540/neon-entities-card?style=for-the-badge
[license-url]: LICENSE
