/**
 * Bambu Companion Cards for Home Assistant
 * Three custom Lovelace cards:
 *   bambu-companion-overview-card
 *   bambu-companion-maintenance-card
 *   bambu-companion-history-card
 */
const VERSION = "0.0.1";

// ── i18n ──────────────────────────────────────────────────────────────────────

const STRINGS = {
    en: {
        select_printer_hint: "Please select a printer in the card settings.",

        // shared editor labels
        editor_printer: "Printer *",
        editor_printer_name: "Printer name (shown in the card)",
        editor_printer_name_placeholder: "Bambu printer",
        editor_currency: "Currency symbol",
        editor_max_entries: "Number of entries (0 = show all)",
        editor_max_height: "Maximum height in px (0 = unlimited)",

        // overview card – diagnostic
        diag_status_not_found: "{name} – print_status not found",
        diag_looking_for: "Looking for:",
        diag_map_keys: "<b>{n} keys in entity map:</b><br>{rows}",
        diag_map_empty: "<b>Entity map empty</b> – serial \"{serial}\" not found in any entity_id",
        diag_bc_entities: "<b>{n} bambu_companion entities for this device:</b><br>{rows}",
        diag_bc_entities_none: "<b>No bambu_companion entities for device_id={did}</b>",
        diag_device_not_found: "<b>Device with serial \"{serial}\" not found in device registry</b>",
        diag_candidates: "<b>{n} entities with serial in entity_id:</b><br>{rows}",
        diag_candidates_none: "<b>No entity with \"{serial}\" in entity_id</b>",
        diag_next_steps: "<b>Next steps:</b><br>1. HA → Settings → Devices & services → Bambu Companion → check entities<br>2. Enable disabled entities<br>3. Restart HA if entities are missing<br>4. Search HA log for \"bambu_companion\"",
        diag_log_serial: "Serial: {serial} | device_id: {did} | entityMap: [{keys}]",
        diag_log_bc: "bc entities: [{eids}]",
        diag_log_candidates: "Candidates: {list}",
        diag_log_none: "none",
        diag_log_header: "[BambuCompanion] Sensor '{eid}' not in hass.states.",

        // overview card – sections
        section_prints: "Prints",
        section_consumption: "Total consumption",
        section_this_month: "This month",
        section_last_print: "Last print",
        tile_total: "Total",
        tile_successful: "Successful",
        tile_failed: "Failed",
        tile_print_time: "Print time",
        tile_filament: "Filament",
        tile_energy: "Energy",
        tile_prints: "Prints",
        tile_cost: "Cost",
        tile_duration: "Duration",
        tile_total_cost: "Total cost",

        // maintenance card
        maint_header: "Upcoming maintenance",
        maint_due_suffix: "({n} due)",
        maint_toggle_warnings: "⚠️ Warnings only",
        maint_toggle_all: "📋 All ({n})",
        maint_empty_all: "No maintenance tasks found",
        maint_empty_warnings: "✅ No maintenance due",
        maint_footer: "{n} tasks ({warn} due)",
        maint_btn_done: "✅ Done",
        maint_btn_reset_tooltip: "Reset maintenance task",
        maint_sub_due: "reached {cur} (interval: {itv})",
        maint_sub_progress: "{cur} / {itv}",
        maint_unit_prints: "prints",
        maint_confirm_title: "⚠️ Reset maintenance task?",
        maint_confirm_msg: "Really reset \"{name}\" to 0? This action cannot be undone.",
        maint_confirm_yes: "🔄 Reset",
        maint_confirm_no: "❌ Cancel",
        maint_reset_error: "BambuCompanion: error during reset:",

        // history card
        history_header: "Print history",
        history_col_name: "Name / date",
        history_col_duration: "Duration",
        history_col_filament: "Filament",
        history_col_energy: "Energy",
        history_col_cost: "Cost",
        history_empty: "No prints recorded yet",
        history_row_success: "✅ Successful",
        history_row_failed: "❌ Failed",
        history_slide_preview: "\u{1F5BC}️ Print preview",
        history_slide_camera: "\u{1F4F7} Camera snapshot",
        modal_title_success: "Successful print",
        modal_title_failed: "Failed print",
        modal_badge_success: "✅ Successful",
        modal_badge_failed: "❌ Failed",
        modal_finished_at: "Finished:",
        modal_section_filament: "🧵 Filament",
        modal_section_nozzle_bed: "🔧 Nozzle & bed",
        modal_section_job: "Print details",
        modal_section_laser: "🔆 Job details",
        modal_section_cut: "✂️ Job details",
        modal_section_energy: "⚡ Energy & cost",
        modal_filaments_count: "Filaments ({n})",
        modal_material: "Material",
        modal_type: "Type",
        modal_color: "Colour",
        modal_source: "Source",
        modal_usage: "Used",
        modal_material_cost: "Material cost",
        modal_nozzle: "Nozzle",
        modal_nozzle_temp: "Nozzle temp.",
        modal_bed_type: "Bed type",
        modal_bed_temp: "Bed temp.",
        modal_plate: "Plate",
        modal_duration: "Duration",
        modal_layers: "Layers",
        modal_layers_laser: "Passes",
        modal_started: "Started",
        modal_finished: "Finished",
        modal_energy: "Energy",
        modal_energy_cost: "Energy cost",
        modal_total: "Total",
        tray_external_spool: "External (spool)",
        tray_external: "External",
        tray_slot: "Slot {n}",

        // plate / bed / nozzle labels (raw value → display)
        plate_cool_plate: "Cool Plate (PLA)",
        plate_engineering_plate: "Engineering Plate (PETG/ABS)",
        plate_high_temp_plate: "High-Temp Plate (ABS/ASA)",
        plate_textured_plate: "Textured Plate (PEI)",
        plate_textured_pei_plate: "Textured PEI Plate",
        plate_smooth_plate: "Smooth Plate (PEI)",
        plate_smooth_pei_plate: "Smooth PEI Plate",
        plate_hot_plate: "Bambu Cool Plate",
        plate_bambu_cool_plate: "Bambu Cool Plate",
        plate_bambu_smooth_pla_plate: "Smooth PLA Plate",
        plate_bambu_engineering_plate: "Engineering Plate",
        plate_supertack_plate: "SuperTack Plate",
        bed_textured_plate: "Textured Plate (PEI)",
        bed_smooth_plate: "Smooth Plate (PEI)",
        bed_hot_plate: "Smooth PEI Plate / High-Temp",
        bed_high_temp_plate: "High-Temp Plate",
        bed_cool_plate: "Cool Plate",
        bed_eng_plate: "Engineering Plate",
        bed_engineering_plate: "Engineering Plate",
        bed_bambu_cool_plate: "Bambu Cool Plate",
        bed_bambu_smooth_pla_plate: "Smooth PLA Plate",
        bed_bambu_engineering_plate: "Engineering Plate",
        bed_supertack_plate: "SuperTack Plate",
        bed_textured_pei_plate: "Textured PEI Plate",
        bed_smooth_pei_plate: "Smooth PEI Plate",
        nozzle_hardened_steel: "Hardened steel",
        nozzle_stainless_steel: "Stainless steel",
        nozzle_brass: "Brass",
        nozzle_tungsten_carbide: "Tungsten carbide",
        nozzle_high_flow_hardened_steel: "High-flow hardened steel",
        nozzle_high_flow_stainless_steel: "High-flow stainless steel",
        nozzle_high_flow_tungsten_carbide: "High-flow tungsten carbide",
        nozzle_unknown: "Unknown",

        // card picker
        card_overview_name: "Bambu Companion – Overview",
        card_overview_desc: "Print statistics (counters, costs, energy) for a Bambu printer",
        card_maintenance_name: "Bambu Companion – Maintenance",
        card_maintenance_desc: "Maintenance status of all tasks with reset buttons",
        card_history_name: "Bambu Companion – Print history",
        card_history_desc: "Table of the most recent prints with duration, filament and cost",
    },
    de: {
        select_printer_hint: "Bitte einen Drucker in den Karteneinstellungen auswählen.",

        editor_printer: "Drucker *",
        editor_printer_name: "Druckername (Anzeige in der Karte)",
        editor_printer_name_placeholder: "Bambu Drucker",
        editor_currency: "Währungssymbol",
        editor_max_entries: "Anzahl Einträge (0 = alle anzeigen)",
        editor_max_height: "Maximale Höhe in px (0 = unbegrenzt)",

        diag_status_not_found: "{name} – print_status nicht gefunden",
        diag_looking_for: "Gesucht:",
        diag_map_keys: "<b>{n} Keys in Entity-Map:</b><br>{rows}",
        diag_map_empty: "<b>Entity-Map leer</b> – Serial \"{serial}\" nirgends in entity_id gefunden",
        diag_bc_entities: "<b>{n} bambu_companion-Entities für dieses Gerät:</b><br>{rows}",
        diag_bc_entities_none: "<b>Keine bambu_companion-Entities für device_id={did}</b>",
        diag_device_not_found: "<b>Gerät mit Serial \"{serial}\" nicht im device-registry gefunden</b>",
        diag_candidates: "<b>{n} Entities mit Serial im entity_id:</b><br>{rows}",
        diag_candidates_none: "<b>Keine Entität mit \"{serial}\" im entity_id</b>",
        diag_next_steps: "<b>Nächste Schritte:</b><br>1. HA → Einstellungen → Geräte & Dienste → Bambu Companion → Entitäten prüfen<br>2. Deaktivierte Entitäten aktivieren<br>3. HA neu starten falls Entities fehlen<br>4. HA-Log nach \"bambu_companion\" durchsuchen",
        diag_log_serial: "Serial: {serial} | device_id: {did} | entityMap: [{keys}]",
        diag_log_bc: "bc entities: [{eids}]",
        diag_log_candidates: "Kandidaten: {list}",
        diag_log_none: "keine",
        diag_log_header: "[BambuCompanion] Sensor '{eid}' nicht in hass.states.",

        section_prints: "Drucke",
        section_consumption: "Verbrauch gesamt",
        section_this_month: "Diesen Monat",
        section_last_print: "Letzter Druck",
        tile_total: "Gesamt",
        tile_successful: "Erfolgreich",
        tile_failed: "Fehlgeschlagen",
        tile_print_time: "Druckzeit",
        tile_filament: "Filament",
        tile_energy: "Energie",
        tile_prints: "Drucke",
        tile_cost: "Kosten",
        tile_duration: "Dauer",
        tile_total_cost: "Gesamtkosten",

        maint_header: "Nächste Wartungen",
        maint_due_suffix: "({n} fällig)",
        maint_toggle_warnings: "⚠️ Nur Warnungen",
        maint_toggle_all: "📋 Alle ({n})",
        maint_empty_all: "Keine Wartungsaufgaben gefunden",
        maint_empty_warnings: "✅ Keine fälligen Wartungen",
        maint_footer: "{n} Aufgaben ({warn} fällig)",
        maint_btn_done: "✅ Erledigt",
        maint_btn_reset_tooltip: "Wartung zurücksetzen",
        maint_sub_due: "hat {cur} erreicht (Intervall: {itv})",
        maint_sub_progress: "{cur} / {itv}",
        maint_unit_prints: "Drucke",
        maint_confirm_title: "⚠️ Wartung zurücksetzen?",
        maint_confirm_msg: "\"{name}\" wirklich auf 0 zurücksetzen? Diese Aktion kann nicht rückgängig gemacht werden.",
        maint_confirm_yes: "🔄 Zurücksetzen",
        maint_confirm_no: "❌ Abbrechen",
        maint_reset_error: "BambuCompanion: Fehler beim Zurücksetzen:",

        history_header: "Druckverlauf",
        history_col_name: "Name / Datum",
        history_col_duration: "Dauer",
        history_col_filament: "Filament",
        history_col_energy: "Energie",
        history_col_cost: "Kosten",
        history_empty: "Noch keine Drucke aufgezeichnet",
        history_row_success: "✅ Erfolgreich",
        history_row_failed: "❌ Fehlgeschlagen",
        history_slide_preview: "\u{1F5BC}️ Druckvorschau",
        history_slide_camera: "\u{1F4F7} Kameraaufnahme",
        modal_title_success: "Erfolgreicher Druck",
        modal_title_failed: "Fehlgeschlagener Druck",
        modal_badge_success: "✅ Erfolgreich",
        modal_badge_failed: "❌ Fehlgeschlagen",
        modal_finished_at: "Beendet:",
        modal_section_filament: "🧵 Filament",
        modal_section_nozzle_bed: "🔧 Düse & Bett",
        modal_section_job: "Druckdetails",
        modal_section_laser: "🔆 Job-Details",
        modal_section_cut: "✂️ Job-Details",
        modal_section_energy: "⚡ Energie & Kosten",
        modal_filaments_count: "Filamente ({n})",
        modal_material: "Material",
        modal_type: "Typ",
        modal_color: "Farbe",
        modal_source: "Lager",
        modal_usage: "Verbrauch",
        modal_material_cost: "Materialkosten",
        modal_nozzle: "Düse",
        modal_nozzle_temp: "Düsentemp.",
        modal_bed_type: "Betttyp",
        modal_bed_temp: "Betttemp.",
        modal_plate: "Platte",
        modal_duration: "Dauer",
        modal_layers: "Schichten",
        modal_layers_laser: "Ebenen/Durchläufe",
        modal_started: "Gestartet",
        modal_finished: "Beendet",
        modal_energy: "Energie",
        modal_energy_cost: "Energiekosten",
        modal_total: "Gesamt",
        tray_external_spool: "Extern (Spule)",
        tray_external: "Extern",
        tray_slot: "Slot {n}",

        plate_cool_plate: "Cool Plate (PLA)",
        plate_engineering_plate: "Engineering Plate (PETG/ABS)",
        plate_high_temp_plate: "High-Temp Plate (ABS/ASA)",
        plate_textured_plate: "Strukturierte Platte (PEI)",
        plate_textured_pei_plate: "Strukturierte PEI-Platte",
        plate_smooth_plate: "Glatte Platte (PEI)",
        plate_smooth_pei_plate: "Glatte PEI-Platte",
        plate_hot_plate: "Bambu Cool Plate",
        plate_bambu_cool_plate: "Bambu Cool Plate",
        plate_bambu_smooth_pla_plate: "Smooth PLA Plate",
        plate_bambu_engineering_plate: "Engineering Plate",
        plate_supertack_plate: "SuperTack Plate",
        bed_textured_plate: "Strukturierte Platte (PEI)",
        bed_smooth_plate: "Glatte Platte (PEI)",
        bed_hot_plate: "Glatte PEI-Platte / High-Temp",
        bed_high_temp_plate: "High-Temp Plate",
        bed_cool_plate: "Cool Plate",
        bed_eng_plate: "Engineering Plate",
        bed_engineering_plate: "Engineering Plate",
        bed_bambu_cool_plate: "Bambu Cool Plate",
        bed_bambu_smooth_pla_plate: "Smooth PLA Plate",
        bed_bambu_engineering_plate: "Engineering Plate",
        bed_supertack_plate: "SuperTack Plate",
        bed_textured_pei_plate: "Strukturierte PEI-Platte",
        bed_smooth_pei_plate: "Glatte PEI-Platte",
        nozzle_hardened_steel: "Gehärteter Stahl",
        nozzle_stainless_steel: "Edelstahl",
        nozzle_brass: "Messing",
        nozzle_tungsten_carbide: "Wolframkarbid",
        nozzle_high_flow_hardened_steel: "High-Flow Gehärteter Stahl",
        nozzle_high_flow_stainless_steel: "High-Flow Edelstahl",
        nozzle_high_flow_tungsten_carbide: "High-Flow Wolframkarbid",
        nozzle_unknown: "Unbekannt",

        card_overview_name: "Bambu Companion – Übersicht",
        card_overview_desc: "Druckstatistiken (Zähler, Kosten, Energie) für einen Bambu-Drucker",
        card_maintenance_name: "Bambu Companion – Wartung",
        card_maintenance_desc: "Wartungsstatus aller Aufgaben mit Reset-Buttons",
        card_history_name: "Bambu Companion – Druckverlauf",
        card_history_desc: "Tabelle der letzten Drucke mit Dauer, Filament und Kosten",
    },
};

function _lang(hass) {
    const raw = hass?.locale?.language || hass?.language
        || (typeof document !== "undefined" && document.documentElement?.lang)
        || (typeof navigator !== "undefined" && navigator.language)
        || "en";
    return String(raw).toLowerCase().split("-")[0];
}

function t(hass, key, params) {
    const table = STRINGS[_lang(hass)] || STRINGS.en;
    let s = table[key] ?? STRINGS.en[key] ?? key;
    if (params) {
        for (const k of Object.keys(params)) {
            s = s.split(`{${k}}`).join(String(params[k]));
        }
    }
    return s;
}

function translatePlate(hass, raw) {
    if (!raw) return "–";
    return t(hass, `plate_${raw.toLowerCase()}`).startsWith("plate_") ? raw : t(hass, `plate_${raw.toLowerCase()}`);
}
function translateBedType(hass, raw) {
    if (!raw) return "–";
    const v = t(hass, `bed_${raw.toLowerCase()}`);
    return v.startsWith("bed_") ? raw : v;
}
function translateNozzleType(hass, raw) {
    if (!raw) return "–";
    const v = t(hass, `nozzle_${raw.toLowerCase()}`);
    return v.startsWith("nozzle_") ? raw : v;
}

// ── Helpers ────────────────────────────────────────────────────────────────────

// Case-insensitive entity resolver – handles uppercase serials stored in HA registry
function resolveEntityId(hass, target) {
    if (hass.states[target]) return target;
    const lower = target.toLowerCase();
    for (const eid of Object.keys(hass.states)) {
        if (eid.toLowerCase() === lower) return eid;
    }
    return target; // fallback (will be "unavailable")
}

/**
 * Known stat keys – used for suffix-matching when entity_id has no serial.
 * Covers all BcStatSensor keys from sensor.py.
 */
const KNOWN_STAT_KEYS = [
    "print_status", "print_progress",
    "total_prints", "successful_prints", "failed_prints",
    "total_print_time", "total_energy", "total_filament", "total_cost",
    "monthly_cost", "monthly_prints",
    "last_print_duration", "last_print_cost",
    "total_filament_cost", "total_energy_cost",
    "left_nozzle_hours", "right_nozzle_hours", "nozzle_hours", "laser_hours",
];

/**
 * Build a {stat_key: entity_id} map for a given serial.
 *
 * Strategy 0: entity registry filtered by platform=bambu_companion + device_id.
 *   Uses serial-substring extract OR known-key suffix matching.
 *   Most robust: works even when HA renamed entity_ids (old registry entries).
 * Strategy 1: entity registry, platform-filtered, serial-substring only.
 * Strategy 2: entity registry without platform filter.
 * Strategy 3: hass.states scan (no entity registry needed).
 */
function buildEntityMap(hass, serial) {
    const map = {};
    if (!hass || !serial) return map;
    const serialLower = serial.toLowerCase();
    const needle = "_" + serialLower + "_";

    const _extract = (eidLower) => {
        const idx = eidLower.indexOf(needle);
        if (idx === -1) return null;
        const key = eidLower.slice(idx + needle.length);
        return key || null;
    };

    const _extractOrSuffix = (eidLower) => {
        // Try serial-substring first
        const k = _extract(eidLower);
        if (k) return k;
        // Fallback: entity_id ends with _<known_key>
        for (const key of KNOWN_STAT_KEYS) {
            if (eidLower.endsWith("_" + key)) return key;
        }
        return null;
    };

    // Strategy 0: device-registry match → platform + device_id
    // Handles cases where HA stored a different entity_id in the registry
    if (hass.entities && hass.devices) {
        let targetDeviceId = null;
        for (const [did, device] of Object.entries(hass.devices)) {
            for (const [domain, identifier] of (device.identifiers ?? [])) {
                if (domain === "bambu_companion" && String(identifier).toLowerCase() === serialLower) {
                    targetDeviceId = did;
                    break;
                }
            }
            if (targetDeviceId) break;
        }
        if (targetDeviceId) {
            for (const [eid, entry] of Object.entries(hass.entities)) {
                if (entry.platform !== "bambu_companion") continue;
                if (entry.device_id !== targetDeviceId) continue;
                const key = _extractOrSuffix(eid.toLowerCase());
                if (key && !map[key]) map[key] = eid;
            }
        }
        if (Object.keys(map).length) return map;
    }

    // Strategy 0b: platform-filtered, no device filter, suffix matching
    // Catches bambu_companion entities not associated with a device (old registry entries)
    if (hass.entities) {
        for (const [eid, entry] of Object.entries(hass.entities)) {
            if (entry.platform !== "bambu_companion") continue;
            const key = _extractOrSuffix(eid.toLowerCase());
            if (key && !map[key]) map[key] = eid;
        }
        if (Object.keys(map).length) return map;
    }

    // Strategy 1: entity registry, platform-filtered, serial-substring
    if (hass.entities) {
        for (const [eid, entry] of Object.entries(hass.entities)) {
            if (entry.platform !== "bambu_companion") continue;
            const key = _extract(eid.toLowerCase());
            if (key) map[key] = eid;
        }
        if (Object.keys(map).length) return map;

        // Strategy 2: entity registry without platform filter
        for (const [eid] of Object.entries(hass.entities)) {
            const key = _extract(eid.toLowerCase());
            if (key) map[key] = eid;
        }
        if (Object.keys(map).length) return map;
    }

    // Strategy 3: scan hass.states (works even without entity registry)
    for (const eid of Object.keys(hass.states ?? {})) {
        const key = _extract(eid.toLowerCase());
        if (key) map[key] = eid;
    }

    return map;
}

/** Find any candidate entity_ids that contain the serial (for diagnostics). */
function _findCandidates(hass, serialLower) {
    const needle = serialLower;
    const found = new Set();
    if (hass.entities) {
        for (const eid of Object.keys(hass.entities)) {
            if (eid.toLowerCase().includes(needle)) found.add(eid);
        }
    }
    for (const eid of Object.keys(hass.states ?? {})) {
        if (eid.toLowerCase().includes(needle)) found.add(eid);
    }
    return [...found].sort();
}

function getState(hass, entityId) {
    const resolved = resolveEntityId(hass, entityId);
    return hass.states[resolved]?.state ?? "unavailable";
}

function getNum(hass, entityId) {
    const v = parseFloat(getState(hass, entityId));
    return isNaN(v) ? 0 : v;
}

function statusColor(status) {
    return {
        printing: "var(--success-color, #4caf50)",
        pause: "var(--warning-color, #ff9800)",
        failed: "var(--error-color,   #f44336)",
        finish: "var(--info-color,    #2196f3)",
    }[status] ?? "var(--secondary-text-color)";
}

const SHARED_STYLE = `
  :host { display: block; height: 100%; }
  ha-card { padding: 16px; box-sizing: border-box; height: 100%; }
  .card-header {
    display: flex; align-items: center; gap: 10px;
    font-size: 1.1em; font-weight: 500; margin-bottom: 16px;
  }
  .section-label {
    font-size: 0.72em; text-transform: uppercase; letter-spacing: 0.06em;
    color: var(--secondary-text-color); margin-bottom: 8px;
  }
  .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
  .grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
  .tile {
    background: var(--secondary-background-color);
    border: 1px solid var(--divider-color);
    border-radius: 8px; padding: 10px; text-align: center;
  }
  .tile-value { font-size: 1.35em; font-weight: 600; }
  .tile-label { font-size: 0.7em; color: var(--secondary-text-color); margin-top: 2px; }
  hr { border: none; border-top: 1px solid var(--divider-color); margin: 12px 0; }
  .ok      { color: var(--success-color, #4caf50); }
  .warning { color: var(--warning-color, #ff9800); }
  .error   { color: var(--error-color,   #f44336); }
  .muted   { color: var(--secondary-text-color); }
`;


// ── Editor Helpers ────────────────────────────────────────────────────────────

const SHARED_EDITOR_STYLE = `
  .row { display:flex; flex-direction:column; gap:6px; margin-bottom:12px; }
  label { font-size:0.85em; color:var(--secondary-text-color); }
  select, input {
    width:100%; padding:8px; box-sizing:border-box;
    border:1px solid var(--divider-color);
    border-radius:4px; background:var(--card-background-color);
    color:var(--primary-text-color); font-size:0.95em;
  }
  .hint { font-size:0.75em; color:var(--secondary-text-color); margin-top:2px; }
`;

function _findPrinters(hass) {
    const result = [];
    const seen = new Set(); // always stores UPPERCASE serials

    // Method 1 (most reliable): scan device registry for devices owned by bambu_companion.
    // Every install has a device with identifiers = [["bambu_companion", serial]].
    if (hass.devices) {
        for (const device of Object.values(hass.devices)) {
            for (const [domain, identifier] of (device.identifiers ?? [])) {
                if (domain !== "bambu_companion") continue;
                const key = identifier.toUpperCase();
                if (seen.has(key)) continue;
                seen.add(key);
                result.push({
                    serial: identifier,
                    label: device.name_by_user || device.name || identifier,
                });
            }
        }
    }

    // Method 2: scan hass.entities (entity registry) for bambu_companion sensors
    // This catches entities where HA assigned a different entity_id than expected
    if (hass.entities) {
        for (const [eid, entry] of Object.entries(hass.entities)) {
            if (entry.platform !== "bambu_companion") continue;
            const m = eid.match(/^sensor\.[a-z_]+_(.+?)_print_status$/i);
            if (!m) continue;
            const key = m[1].toUpperCase();
            if (seen.has(key)) continue;
            // Resolve label via device registry
            let label = m[1];
            if (entry.device_id && hass.devices) {
                const device = hass.devices[entry.device_id];
                if (device) label = device.name_by_user || device.name || m[1];
            }
            seen.add(key);
            result.push({ serial: m[1], label });
        }
    }

    // Method 3: scan hass.states for bc_ entity_id pattern (fallback for older HA versions)
    for (const entityId of Object.keys(hass.states ?? {})) {
        const m = entityId.match(/^sensor\.bc_(.+?)_print_status$/i);
        const key = m?.[1]?.toUpperCase();
        if (!m || seen.has(key)) continue;
        seen.add(key);
        let label = m[1];
        if (hass.entities && hass.devices) {
            const entry = hass.entities[entityId];
            if (entry?.device_id) {
                const device = hass.devices[entry.device_id];
                if (device) label = device.name_by_user || device.name || m[1];
            }
        }
        result.push({ serial: m[1], label });
    }

    result.sort((a, b) => a.label.localeCompare(b.label));
    return result;
}

function _printerSelect(printers, current) {
    if (!printers.length) {
        return `<select id="serial"><option value="">– Kein Bambu Companion Drucker gefunden –</option></select>
                <div class="hint">Bitte zuerst die Integration einrichten.</div>`;
    }
    const opts = printers.map(({ serial, label }) =>
        `<option value="${serial}"${serial === current ? " selected" : ""}>${label}</option>`
    ).join("");
    return `<select id="serial"><option value="">– Drucker wählen –</option>${opts}</select>`;
}

// ── Overview Card ─────────────────────────────────────────────────────────────

class BambuCompanionOverviewCard extends HTMLElement {
    constructor() { super(); this.attachShadow({ mode: "open" }); }

    setConfig(config) {
        this._config = config;
        this._entityMap = {};
    }

    set hass(hass) {
        this._hass = hass;
        // Rebuild entity map on each hass update so we always use the actual entity_ids
        if (this._config?.serial) {
            this._entityMap = buildEntityMap(hass, this._config.serial);
        }
        this._render();
    }

    /** Return the actual entity_id for a stat key, with fallback to bc_ pattern. */
    _e(key) {
        return this._entityMap?.[key]
            ?? resolveEntityId(this._hass, `sensor.bc_${this._config.serial.toLowerCase()}_${key}`);
    }

    _render() {
        if (!this._config?.serial) {
            this.shadowRoot.innerHTML = `<ha-card><div style="padding:16px;color:var(--secondary-text-color)">${t(this._hass, "select_printer_hint")}</div></ha-card>`;
            return;
        }
        if (!this._hass || !this._config) return;
        const h = this._hass;
        const { serial, currency = "€", printer_name = serial } = this._config;

        const statusEid = this._e("print_status");
        const status = getState(h, statusEid);

        const progress = getNum(h, this._e("print_progress"));
        const totalPrints = getNum(h, this._e("total_prints"));
        const successPrints = getNum(h, this._e("successful_prints"));
        const failedPrints = getNum(h, this._e("failed_prints"));
        const printTime = getNum(h, this._e("total_print_time"));
        const filament = getNum(h, this._e("total_filament"));
        const energy = getNum(h, this._e("total_energy"));
        const totalCost = getNum(h, this._e("total_cost"));
        const monthlyPrints = getNum(h, this._e("monthly_prints"));
        const monthlyCost = getNum(h, this._e("monthly_cost"));
        const lastDuration = getNum(h, this._e("last_print_duration"));
        const lastCost = getNum(h, this._e("last_print_cost"));

        // Show diagnostic card when entity is truly missing
        if (status === "unavailable" && !h.states[statusEid]) {
            const serialLower = serial.toLowerCase();
            const mapKeys = Object.keys(this._entityMap || {});

            // Find device_id for this serial
            let diagDeviceId = null;
            if (h.devices) {
                for (const [did, device] of Object.entries(h.devices)) {
                    for (const [domain, identifier] of (device.identifiers ?? [])) {
                        if (domain === "bambu_companion" && String(identifier).toLowerCase() === serialLower) { diagDeviceId = did; break; }
                    }
                    if (diagDeviceId) break;
                }
            }

            // Find ALL bambu_companion entities for this device
            const bcEntities = [];
            if (h.entities && diagDeviceId) {
                for (const [eid, entry] of Object.entries(h.entities)) {
                    if (entry.platform === "bambu_companion" && entry.device_id === diagDeviceId) {
                        bcEntities.push(eid);
                    }
                }
            }

            const candidates = _findCandidates(h, serialLower);
            const mapInfo = mapKeys.length
                ? t(h, "diag_map_keys", {
                    n: mapKeys.length,
                    rows: mapKeys.sort().map(k => `&nbsp;&nbsp;<code>${k}</code> → <code>${this._entityMap[k]}</code>`).join("<br>"),
                })
                : t(h, "diag_map_empty", { serial });
            const bcInfo = bcEntities.length
                ? t(h, "diag_bc_entities", {
                    n: bcEntities.length,
                    rows: bcEntities.sort().map(e => `&nbsp;&nbsp;<code>${e}</code>`).join("<br>"),
                })
                : diagDeviceId
                    ? t(h, "diag_bc_entities_none", { did: diagDeviceId })
                    : t(h, "diag_device_not_found", { serial: serialLower });
            const candidateInfo = candidates.length
                ? t(h, "diag_candidates", {
                    n: candidates.length,
                    rows: candidates.map(e => `&nbsp;&nbsp;<code>${e}</code>`).join("<br>"),
                })
                : t(h, "diag_candidates_none", { serial: serialLower });
            console.warn(
                t(h, "diag_log_header", { eid: statusEid }) + "\n" +
                t(h, "diag_log_serial", { serial, did: diagDeviceId, keys: mapKeys.join(", ") }) + "\n" +
                t(h, "diag_log_bc", { eids: bcEntities.join(", ") }) + "\n" +
                t(h, "diag_log_candidates", { list: candidates.join(", ") || t(h, "diag_log_none") })
            );
            this.shadowRoot.innerHTML = `
      <style>${SHARED_STYLE}
        code { background:var(--secondary-background-color); padding:1px 4px; border-radius:3px; font-size:0.82em; word-break:break-all; }
        .diag { font-size:0.78em; line-height:1.8; margin-top:8px; }
        hr { border:none; border-top:1px solid var(--divider-color); margin:8px 0; }
      </style>
      <ha-card>
        <div class="card-header">⚠️ ${t(h, "diag_status_not_found", { name: printer_name })}</div>
        <div style="font-size:0.8em;color:var(--error-color,#f44336);margin-bottom:4px">
          ${t(h, "diag_looking_for")} <code>${statusEid}</code>
        </div>
        <div class="diag">${bcInfo}</div>
        <hr>
        <div class="diag">${mapInfo}</div>
        <hr>
        <div class="diag">${candidateInfo}</div>
        <hr>
        <div class="diag" style="color:var(--secondary-text-color)">
          ${t(h, "diag_next_steps")}
        </div>
      </ha-card>`;
            return;
        }

        const color = statusColor(status);
        const isPrinting = status === "printing" || status === "pause";

        this.shadowRoot.innerHTML = `
      <style>
        ${SHARED_STYLE}
        .status-dot {
          width: 11px; height: 11px; border-radius: 50%;
          background: ${color}; flex-shrink: 0;
        }
        .status-badge {
          font-size: 0.75em; padding: 2px 9px; border-radius: 12px;
          background: ${color}22; color: ${color};
          font-weight: 700; text-transform: capitalize; margin-left: auto;
        }
        .progress-bar {
          height: 4px; background: var(--secondary-background-color);
          border-radius: 2px; margin-bottom: 14px; overflow: hidden;
        }
        .progress-fill {
          height: 100%; border-radius: 2px;
          background: var(--primary-color);
          width: ${progress}%;
          transition: width 0.4s ease;
        }
        section { margin-bottom: 14px; }
        .tile[data-entity] { cursor: pointer; transition: transform 0.1s, box-shadow 0.1s; }
        .tile[data-entity]:hover { transform: translateY(-2px); box-shadow: 0 3px 8px rgba(0,0,0,0.15); }
        .tile[data-entity]:active { transform: scale(0.97); }
        .status-badge[data-entity] { cursor: pointer; }
        .status-badge[data-entity]:hover { opacity: 0.8; }
      </style>
      <ha-card>
        <div class="card-header">
          <div class="status-dot"></div>
          <span>📊 ${printer_name}</span>
          <div class="status-badge" data-entity="${this._e('print_status')}">${status}${isPrinting ? ` ${progress}%` : ""}</div>
        </div>

        ${isPrinting ? `<div class="progress-bar"><div class="progress-fill"></div></div>` : ""}

        <section>
          <div class="section-label">${t(h, "section_prints")}</div>
          <div class="grid-3">
            <div class="tile" data-entity="${this._e('total_prints')}"><div class="tile-value">${totalPrints}</div><div class="tile-label">${t(h, "tile_total")}</div></div>
            <div class="tile" data-entity="${this._e('successful_prints')}"><div class="tile-value ok">${successPrints}</div><div class="tile-label">${t(h, "tile_successful")}</div></div>
            <div class="tile" data-entity="${this._e('failed_prints')}"><div class="tile-value error">${failedPrints}</div><div class="tile-label">${t(h, "tile_failed")}</div></div>
          </div>
        </section>

        <section>
          <div class="section-label">${t(h, "section_consumption")}</div>
          <div class="grid-3">
            <div class="tile" data-entity="${this._e('total_print_time')}"><div class="tile-value">${printTime.toFixed(1)} h</div><div class="tile-label">${t(h, "tile_print_time")}</div></div>
            <div class="tile" data-entity="${this._e('total_filament')}"><div class="tile-value">${filament.toFixed(0)} g</div><div class="tile-label">${t(h, "tile_filament")}</div></div>
            <div class="tile" data-entity="${this._e('total_energy')}"><div class="tile-value">${energy.toFixed(2)} kWh</div><div class="tile-label">${t(h, "tile_energy")}</div></div>
          </div>
        </section>

        <hr>

        <section>
          <div class="section-label">${t(h, "section_this_month")}</div>
          <div class="grid-2">
            <div class="tile" data-entity="${this._e('monthly_prints')}"><div class="tile-value">${monthlyPrints}</div><div class="tile-label">${t(h, "tile_prints")}</div></div>
            <div class="tile" data-entity="${this._e('monthly_cost')}"><div class="tile-value">${monthlyCost.toFixed(2)} ${currency}</div><div class="tile-label">${t(h, "tile_cost")}</div></div>
          </div>
        </section>

        <section>
          <div class="section-label">${t(h, "section_last_print")}</div>
          <div class="grid-2">
            <div class="tile" data-entity="${this._e('last_print_duration')}"><div class="tile-value">${lastDuration} min</div><div class="tile-label">${t(h, "tile_duration")}</div></div>
            <div class="tile" data-entity="${this._e('last_print_cost')}"><div class="tile-value">${lastCost.toFixed(2)} ${currency}</div><div class="tile-label">${t(h, "tile_cost")}</div></div>
          </div>
        </section>

        <div class="tile" style="text-align:center" data-entity="${this._e('total_cost')}">
          <div class="tile-value">${totalCost.toFixed(2)} ${currency}</div>
          <div class="tile-label">${t(h, "tile_total_cost")}</div>
        </div>
      </ha-card>
    `;
        // Delegated click → open HA more-info dialog (history chart) once
        if (!this._clickListenerAdded) {
            this._clickListenerAdded = true;
            this.shadowRoot.addEventListener("click", e => {
                const target = e.target.closest("[data-entity]");
                if (target?.dataset.entity) {
                    this.dispatchEvent(new CustomEvent("hass-more-info", {
                        bubbles: true, composed: true,
                        detail: { entityId: target.dataset.entity },
                    }));
                }
            });
        }
    }

    getCardSize() { return 7; }
    getGridOptions() { return { columns: 12, rows: 10, min_columns: 6, min_rows: 3 }; }
    static getStubConfig() { return { serial: "", currency: "€", printer_name: "" }; }
    static getConfigElement() { return document.createElement("bambu-companion-overview-card-editor"); }
}


// ── Overview Card Editor ──────────────────────────────────────────────────────

class BambuCompanionOverviewCardEditor extends HTMLElement {
    constructor() { super(); this.attachShadow({ mode: "open" }); }

    setConfig(config) { this._config = config; this._render(); }
    set hass(hass) { this._hass = hass; this._render(); }

    _fire() {
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config }, bubbles: true, composed: true }));
    }

    _render() {
        if (!this._hass) return;
        const c = this._config || {};
        const printers = _findPrinters(this._hass);

        this.shadowRoot.innerHTML = `
      <style>${SHARED_EDITOR_STYLE}</style>
      <div class="row">
        <label>${t(this._hass, "editor_printer")}</label>
        ${_printerSelect(printers, c.serial ?? "")}
      </div>
      <div class="row">
        <label>${t(this._hass, "editor_printer_name")}</label>
        <input id="printer_name" type="text" placeholder="${t(this._hass, "editor_printer_name_placeholder")}">
      </div>
      <div class="row">
        <label>${t(this._hass, "editor_currency")}</label>
        <input id="currency" type="text" placeholder="€">
      </div>`;

        // set current values
        const sel = this.shadowRoot.getElementById("serial");
        sel.value = c.serial ?? "";
        sel.addEventListener("change", e => { this._config = { ...this._config, serial: e.target.value }; this._fire(); });

        [["printer_name", ""], ["currency", "€"]].forEach(([id, def]) => {
            const inp = this.shadowRoot.getElementById(id);
            inp.value = c[id] ?? def;
            inp.addEventListener("change", e => { this._config = { ...this._config, [id]: e.target.value }; this._fire(); });
        });
    }
}


// ── Maintenance Card ──────────────────────────────────────────────────────────

class BambuCompanionMaintenanceCard extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
        this._showAll = false; // default: only show warnings
        this._confirmVisible = false;
    }

    setConfig(config) {
        this._config = config;
    }

    set hass(hass) { this._hass = hass; if (!this._confirmVisible) this._render(); }

    _render() {
        if (!this._hass || !this._config) return;
        if (!this._config.serial) {
            this.shadowRoot.innerHTML = `<ha-card><div style="padding:16px;color:var(--secondary-text-color)">${t(this._hass, "select_printer_hint")}</div></ha-card>`;
            return;
        }
        const h = this._hass;
        const { serial: _serial } = this._config;
        const serialLc = _serial.toLowerCase();

        // ── Find maintenance sensors via device registry ──────────────────
        // Uses the same device-registry approach as buildEntityMap() so that
        // entity IDs that HA auto-assigned (e.g. sensor.h2d_kermit_wartung_*)
        // are found regardless of their naming.
        let maintEntityIds = [];
        let selectEntityId = `select.bc_${serialLc}_maintenance_task`;
        let resetBtnId     = `button.bc_${serialLc}_reset_selected_task`;

        if (h.entities && h.devices) {
            // 1. Locate the bambu_companion device for this serial
            let targetDeviceId = null;
            for (const [did, device] of Object.entries(h.devices)) {
                for (const [domain, identifier] of (device.identifiers ?? [])) {
                    if (domain === "bambu_companion" && String(identifier).toLowerCase() === serialLc) {
                        targetDeviceId = did;
                        break;
                    }
                }
                if (targetDeviceId) break;
            }

            if (targetDeviceId) {
                // 2. Collect all bambu_companion entities for this device
                for (const [eid, entry] of Object.entries(h.entities)) {
                    if (entry.platform !== "bambu_companion") continue;
                    if (entry.device_id !== targetDeviceId) continue;
                    const state = h.states[eid];
                    if (!state) continue;
                    if (eid.startsWith("sensor.") && state.attributes.task_key !== undefined) {
                        maintEntityIds.push(eid);
                    } else if (eid.startsWith("select.") && !eid.includes("nozzle") && state.attributes.options !== undefined) {
                        // Maintenance task select (not the nozzle select)
                        selectEntityId = eid;
                    } else if (eid.startsWith("button.") && !eid.includes("nozzle")) {
                        // The reset_selected_task button (not a nozzle reset button)
                        resetBtnId = eid;
                    }
                }
            }
        }

        // ── Fallback: scan hass.states for sensors with task_key attribute ─
        if (!maintEntityIds.length) {
            const prefixFallback = `sensor.bc_${serialLc}_maint_`;
            for (const [eid, state] of Object.entries(h.states)) {
                if (!eid.startsWith("sensor.")) continue;
                if (state.attributes.task_key !== undefined) {
                    // If we have a serial hint, try to match it (skip unrelated printers)
                    const eidLc = eid.toLowerCase();
                    if (eidLc.startsWith(prefixFallback) || eidLc.includes(serialLc)) {
                        maintEntityIds.push(eid);
                    }
                }
            }
            // Last resort: all sensors with task_key (single-printer setups)
            if (!maintEntityIds.length) {
                for (const [eid, state] of Object.entries(h.states)) {
                    if (eid.startsWith("sensor.") && state.attributes.task_key !== undefined) {
                        maintEntityIds.push(eid);
                    }
                }
            }
        }

        const tasks = maintEntityIds
            .map(id => {
                const state = h.states[id];
                // Strip the localized "Maintenance: " / "Wartung: " prefix from friendly_name.
                // HA already translates friendly_name when the sensor uses a translation_key.
                const fn = state.attributes.friendly_name ?? id;
                const stripped = fn.replace(/^[^:]+:\s*/, "");
                return {
                    id,
                    key: state.attributes.task_key ?? id,
                    name: stripped || state.attributes.task_name || fn,
                    status: state.state,
                    attrs: state.attributes,
                };
            })
            .sort((a, b) => (a.status === "warning" ? -1 : 1));

        console.debug(`BambuCompanion Maintenance [${serialLc}]: found ${tasks.length} tasks (${tasks.filter(t=>t.status==="warning").length} warnings), select="${selectEntityId}", btn="${resetBtnId}"`);

        const warnCount = tasks.filter(t => t.status === "warning").length;
        const visibleTasks = this._showAll ? tasks : tasks.filter(t => t.status === "warning");

        const rows = visibleTasks.map(task => {
            const warn = task.status === "warning";
            const trigger = task.attrs.trigger ?? "";
            const cur = task.attrs.current_value ?? 0;
            const itv = task.attrs.interval ?? 0;
            const fmt = (v) => (trigger === "print_count" || trigger === "laser_jobs")
                ? `${Math.round(v)} ${t(h, "maint_unit_prints")}` : `${parseFloat(v).toFixed(1)} h`;
            const subText = warn
                ? t(h, "maint_sub_due", { cur: fmt(cur), itv: fmt(itv) })
                : t(h, "maint_sub_progress", { cur: fmt(cur), itv: fmt(itv) });
            return `
        <div class="task ${warn ? "warn" : "ok"}">
          <div class="task-left">
            <span class="task-icon">${warn ? "⚠️" : "✅"}</span>
            <div>
              <div class="task-name">${task.name}</div>
              <div class="task-sub ${warn ? "warning" : "muted"}">${subText}</div>
            </div>
          </div>
          ${warn
            ? `<button class="reset-btn" data-task-key="${task.key}" data-task-name="${task.name}" data-select="${selectEntityId}" data-button="${resetBtnId}">${t(h, "maint_btn_done")}</button>`
            : `<button class="reset-btn-small" data-task-key="${task.key}" data-task-name="${task.name}" data-select="${selectEntityId}" data-button="${resetBtnId}" title="${t(h, "maint_btn_reset_tooltip")}">🔄</button>`
          }
        </div>`;
        }).join("");

        this.shadowRoot.innerHTML = `
      <style>
        ${SHARED_STYLE}
        .task {
          display: flex; align-items: center; justify-content: space-between;
          padding: 10px; border-radius: 8px; margin-bottom: 8px;
          background: var(--secondary-background-color);
        }
        .task.warn { border-left: 3px solid var(--warning-color, #ff9800); }
        .task.ok   { border-left: 3px solid var(--success-color, #4caf50); }
        .task-left { display: flex; align-items: center; gap: 10px; }
        .task-icon { font-size: 1.2em; }
        .task-name { font-weight: 500; font-size: 0.95em; }
        .task-sub  { font-size: 0.75em; }
        .reset-btn {
          background: var(--primary-color); color: white;
          border: none; border-radius: 4px; padding: 6px 12px;
          cursor: pointer; font-size: 0.82em; white-space: nowrap;
        }
        .reset-btn:hover { opacity: 0.85; }
        .reset-btn-small {
          background: none; border: 1px solid var(--divider-color, #ccc);
          border-radius: 4px; padding: 4px 8px; cursor: pointer;
          font-size: 1em; line-height: 1; flex-shrink: 0;
        }
        .reset-btn-small:hover { background: var(--secondary-background-color); }
        /* Confirmation overlay */
        .confirm-overlay {
          display: none; position: absolute; inset: 0; z-index: 10;
          background: rgba(0,0,0,0.45); border-radius: var(--ha-card-border-radius, 12px);
          align-items: center; justify-content: center;
        }
        .confirm-overlay.visible { display: flex; }
        .confirm-box {
          background: var(--card-background-color, #fff);
          border-radius: 10px; padding: 20px 22px; max-width: 280px; width: 90%;
          box-shadow: 0 4px 24px rgba(0,0,0,0.25);
          display: flex; flex-direction: column; gap: 12px;
        }
        .confirm-title { font-weight: 600; font-size: 0.95em; }
        .confirm-msg   { font-size: 0.85em; color: var(--secondary-text-color); line-height: 1.4; }
        .confirm-actions { display: flex; gap: 8px; justify-content: flex-end; }
        .confirm-yes {
          background: var(--error-color, #db4437); color: #fff;
          border: none; border-radius: 4px; padding: 7px 14px;
          cursor: pointer; font-size: 0.85em; font-weight: 500;
        }
        .confirm-yes:hover { opacity: 0.85; }
        .confirm-no {
          background: none; border: 1px solid var(--divider-color, #ccc);
          border-radius: 4px; padding: 7px 14px;
          cursor: pointer; font-size: 0.85em;
        }
        .confirm-no:hover { background: var(--secondary-background-color); }
        .toggle-btn {
          background: none; border: 1px solid var(--divider-color, #ccc);
          border-radius: 4px; padding: 3px 8px; cursor: pointer;
          font-size: 0.78em; color: var(--secondary-text-color);
        }
        .toggle-btn:hover { background: var(--secondary-background-color); }
        .card-header-row {
          display: flex; align-items: center; justify-content: space-between;
          padding: 12px 16px 0;
        }
        .card-header-title { font-size: 1.1em; font-weight: 500; }
        .empty { color: var(--secondary-text-color); text-align: center; padding: 20px; }
        .card-body { padding: 12px 16px; }
      </style>
      <ha-card style="position:relative">
        <div class="confirm-overlay" id="confirm-overlay">
          <div class="confirm-box">
            <div class="confirm-title">${t(h, "maint_confirm_title")}</div>
            <div class="confirm-msg" id="confirm-msg"></div>
            <div class="confirm-actions">
              <button class="confirm-no"  id="confirm-no">${t(h, "maint_confirm_no")}</button>
              <button class="confirm-yes" id="confirm-yes">${t(h, "maint_confirm_yes")}</button>
            </div>
          </div>
        </div>
        <div class="card-header-row">
          <span class="card-header-title">🔧 ${t(h, "maint_header")}${warnCount > 0 ? ` <span style="color:var(--warning-color,#ff9800);font-size:0.85em">${t(h, "maint_due_suffix", { n: warnCount })}</span>` : ""}</span>
          <button class="toggle-btn" id="toggle-btn">${this._showAll ? t(h, "maint_toggle_warnings") : t(h, "maint_toggle_all", { n: tasks.length })}</button>
        </div>
        <div class="card-body">
          ${visibleTasks.length ? rows : `<div class="empty">${this._showAll ? t(h, "maint_empty_all") : t(h, "maint_empty_warnings")}</div>`}
        </div>
        <div style="padding:0 16px 8px;font-size:0.7em;color:var(--secondary-text-color);text-align:right">${t(h, "maint_footer", { n: tasks.length, warn: warnCount })}</div>
      </ha-card>
    `;

        this.shadowRoot.querySelector("#toggle-btn")?.addEventListener("click", () => {
            this._showAll = !this._showAll;
            this._render();
        });

        // Confirmation overlay logic
        const overlay   = this.shadowRoot.querySelector("#confirm-overlay");
        const confirmMsg = this.shadowRoot.querySelector("#confirm-msg");
        let _pendingSelect = null, _pendingButton = null, _pendingTaskKey = null, _pendingTaskName = null;

        const showConfirm = (taskKey, taskName, selectEid, buttonEid) => {
            _pendingSelect   = selectEid;
            _pendingButton   = buttonEid;
            _pendingTaskKey  = taskKey;
            _pendingTaskName = taskName;
            confirmMsg.textContent = t(h, "maint_confirm_msg", { name: taskName });
            overlay.classList.add("visible");
            this._confirmVisible = true;
        };
        const hideConfirm = () => {
            overlay.classList.remove("visible");
            this._confirmVisible = false;
            _pendingSelect = null;
            _pendingButton = null;
            _pendingTaskKey = null;
            _pendingTaskName = null;
        };

        this.shadowRoot.querySelector("#confirm-no")?.addEventListener("click", hideConfirm);
        overlay.addEventListener("click", (e) => { if (e.target === overlay) hideConfirm(); });

        this.shadowRoot.querySelector("#confirm-yes")?.addEventListener("click", async () => {
            const selectEid = _pendingSelect;
            const buttonEid = _pendingButton;
            const taskKey   = _pendingTaskKey;
            hideConfirm();
            try {
                await this._hass.callService("select", "select_option", { entity_id: selectEid, option: taskKey });
                await this._hass.callService("button", "press", { entity_id: buttonEid });
            } catch (e) {
                console.error(t(h, "maint_reset_error"), e);
            }
        });

        this.shadowRoot.querySelectorAll(".reset-btn, .reset-btn-small").forEach(btn => {
            btn.addEventListener("click", () => {
                showConfirm(btn.dataset.taskKey, btn.dataset.taskName, btn.dataset.select, btn.dataset.button);
            });
        });
    }

    getCardSize() { return 4; }
    getGridOptions() { return { columns: 12, rows: 4, min_columns: 6, min_rows: 3 }; }
    static getStubConfig() { return { serial: "" }; }
    static getConfigElement() { return document.createElement("bambu-companion-maintenance-card-editor"); }
}


// ── Maintenance Card Editor ───────────────────────────────────────────────────

class BambuCompanionMaintenanceCardEditor extends HTMLElement {
    constructor() { super(); this.attachShadow({ mode: "open" }); }

    setConfig(config) { this._config = config; this._render(); }
    set hass(hass) { this._hass = hass; this._render(); }

    _fire() {
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config }, bubbles: true, composed: true }));
    }

    _render() {
        if (!this._hass) return;
        const c = this._config || {};
        const printers = _findPrinters(this._hass);

        this.shadowRoot.innerHTML = `
      <style>${SHARED_EDITOR_STYLE}</style>
      <div class="row">
        <label>${t(this._hass, "editor_printer")}</label>
        ${_printerSelect(printers, c.serial ?? "")}
      </div>`;

        const sel = this.shadowRoot.getElementById("serial");
        sel.value = c.serial ?? "";
        sel.addEventListener("change", e => { this._config = { ...this._config, serial: e.target.value }; this._fire(); });
    }
}


// ── History Card ──────────────────────────────────────────────────────────────

class BambuCompanionHistoryCard extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
        this._imgCache   = new Map(); // idx → { cover: dataUrl, camera: dataUrl }
        this._imgPending = new Set(); // idx currently being fetched
        this._imgObserver = null;
    }

    setConfig(config) {
        this._config = config;
        this._entityMap = {};
    }

    set hass(hass) {
        this._hass = hass;
        if (this._config?.serial) {
            this._entityMap = buildEntityMap(hass, this._config.serial);
        }
        this._render();
    }

    _e(key) {
        return this._entityMap?.[key]
            ?? resolveEntityId(this._hass, `sensor.bc_${this._config.serial.toLowerCase()}_${key}`);
    }

    _render() {
        if (!this._hass || !this._config) return;
        // Don't re-render while the detail modal is open — it would destroy the overlay
        if (this.shadowRoot.querySelector(".modal-overlay")) return;
        if (!this._config.serial) {
            this.shadowRoot.innerHTML = `<ha-card><div style="padding:16px;color:var(--secondary-text-color)">${t(this._hass, "select_printer_hint")}</div></ha-card>`;
            return;
        }
        const h = this._hass;
        const { serial: _serial2, max_entries = 20, max_height = 400 } = this._config;
        const serial = _serial2.toLowerCase();

        // Read currency from sensor unit_of_measurement (set by integration config)
        const currencyEid = this._e("total_cost");
        const currency = h.states[currencyEid]?.attributes?.unit_of_measurement ?? "€";

        const totalPrintsEid = this._e("total_prints");
        const fullHistory = h.states[totalPrintsEid]?.attributes?.history ?? [];
        const history = max_entries > 0 ? fullHistory.slice(0, max_entries) : fullHistory;
        const scrollStyle = max_height > 0 ? `max-height:${max_height}px; overflow-y:auto;` : "overflow-y:auto;";

        const rows = history.map((p, idx) => {
            const ok = p.status === "success" || p.success === true;
            const ts = p.timestamp_end || p.end_time;
            const dateStr = ts
                ? (typeof ts === "number" ? new Date(ts * 1000) : new Date(ts)).toLocaleString()
                : "–";
            const duration = p.duration_min != null ? `${Math.round(p.duration_min)} min` : "–";
            const cost = p.total_cost != null ? `${parseFloat(p.total_cost).toFixed(2)} ${currency}` : "–";
            const fil = (p.filament_weight_g ?? p.total_filament_g) != null
                ? `${parseFloat(p.filament_weight_g ?? p.total_filament_g).toFixed(1)} g` : "–";
            const energy = p.energy_kwh != null ? `${parseFloat(p.energy_kwh).toFixed(3)} kWh` : "–";
            // Name: try all possible fields, last resort: extract from gcode_file path
            let printName = p.name || p.project_name || p.subtask_name || "";
            if (!printName && p.gcode_file) {
                // e.g. "ftp:///something/My_Print.gcode.3mf" → "My_Print.gcode"
                const fname = p.gcode_file.split("/").pop() || "";
                printName = fname.replace(/\.[^.]+$/, "").replace(/_/g, " ");
            }
            // Cover image: show cached image immediately; otherwise a placeholder
            // that the IntersectionObserver will replace once the row scrolls into view.
            const stored = p.cover_image_url || "";
            const cachedImg = this._imgCache.get(idx);
            const imgUrl = (cachedImg?.cover || cachedImg?.camera) || (stored.startsWith("data:") ? stored : "");
            const thumbInner = imgUrl
                ? `<img src="${imgUrl}" style="width:48px;height:48px;object-fit:cover;border-radius:4px;display:block;">`
                : `<div class="thumb-ph" style="width:48px;height:48px;border-radius:4px;background:var(--divider-color);display:flex;align-items:center;justify-content:center;font-size:1.4em;">${ok ? "✅" : "❌"}</div>`;
            const thumbHtml = `<div class="thumb-wrap" data-idx="${idx}" style="width:48px;height:48px;flex-shrink:0;">${thumbInner}</div>`;
            // Build filament color swatches for the row (use trays_used if available)
            // Filter out empty external spool entries (no filament type = not in use)
            const notEmptyExt = t => {
                const rl2 = (t.name || "").toLowerCase();
                const isExt = (t.slot != null && parseInt(t.slot) >= 254)
                           || (t.ams  != null && parseInt(t.ams)  >= 254)
                           || rl2.startsWith("external spool");
                return !isExt || !!(t.type && t.type !== "" && t.type.toLowerCase() !== "unknown");
            };
            const rowTrays = (Array.isArray(p.trays_used) && p.trays_used.length > 0)
                ? p.trays_used.filter(notEmptyExt)
                : (p.active_tray ? [p.active_tray] : []);
            const rowSwatches = rowTrays.map(t => {
                const col = (typeof t.color === "string" ? t.color : "").replace(/^#/, "");
                const hexC = (col.length >= 8 && col.slice(6, 8).toLowerCase() === "00") ? "" : col.slice(0, 6);
                return hexC ? `<span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#${hexC};border:1px solid var(--divider-color);flex-shrink:0;"></span>` : "";
            }).filter(Boolean).join("");
            const swatchesRow = rowSwatches ? `<div style="display:flex;gap:3px;margin-top:3px;padding-left:2px;flex-wrap:wrap;">${rowSwatches}</div>` : "";
            return `
        <tr class="print-row${ok ? "" : " row-failed"}" data-idx="${idx}" style="cursor:pointer">
          <td style="width:56px;padding-right:4px">${thumbHtml}</td>
          <td>
            <div style="font-weight:500;font-size:0.9em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:140px">${printName || (ok ? t(h, "history_row_success") : t(h, "history_row_failed"))}</div>
            <div class="muted" style="font-size:0.78em">${dateStr}</div>
            ${swatchesRow}
          </td>
          <td class="right">${duration}</td>
          <td class="right">${fil}</td>
          <td class="right">${energy}</td>
          <td class="right">${cost}</td>
        </tr>`;
        }).join("");

        this.shadowRoot.innerHTML = `
      <style>
        ${SHARED_STYLE}
        .table-wrap { ${scrollStyle} }
        table { width: 100%; border-collapse: collapse; font-size: 0.85em; }
        thead th {
          position: sticky; top: 0;
          background: var(--card-background-color);
          text-align: left; padding: 4px 6px;
          color: var(--secondary-text-color);
          font-size: 0.72em; text-transform: uppercase; letter-spacing: 0.06em;
          z-index: 1;
        }
        td { padding: 8px 6px; border-top: 1px solid var(--divider-color); }
        .right { text-align: right; }
        .empty { color: var(--secondary-text-color); text-align: center; padding: 20px; }
        .print-row:hover td { background: var(--secondary-background-color); }
        .row-failed td { color: var(--error-color, #db4437); }
        .row-failed .muted { color: color-mix(in srgb, var(--error-color, #db4437) 70%, transparent); }
        /* ── Detail Modal ── */
        .modal-overlay {
          position: fixed; inset: 0; background: rgba(0,0,0,0.55);
          display: flex; align-items: center; justify-content: center;
          z-index: 9999; padding: 16px; box-sizing: border-box;
        }
        .modal {
          background: var(--card-background-color);
          border-radius: 12px; padding: 0;
          width: 100%; max-width: 800px;
          max-height: 90vh; overflow-y: auto; box-shadow: 0 8px 32px rgba(0,0,0,0.35);
        }
        .img-area { position: relative; border-radius: 12px 12px 0 0; overflow: hidden; background: var(--secondary-background-color); }
        .modal-img { width: 100%; max-height: 480px; object-fit: contain; display: block; }
        .modal-img-placeholder {
          width: 100%; height: 120px; background: var(--secondary-background-color);
          display: flex; align-items: center; justify-content: center; font-size: 3em;
        }
        .slide-ctrl {
          display: flex; align-items: center; justify-content: space-between;
          padding: 5px 12px; border-top: 1px solid var(--divider-color);
          background: var(--secondary-background-color);
        }
        .slide-btn {
          background: none; border: none; cursor: pointer; padding: 0 6px;
          font-size: 1.4em; color: var(--primary-text-color); opacity: 0.65; line-height: 1;
        }
        .slide-btn:hover { opacity: 1; }
        .slide-center { display: flex; flex-direction: column; align-items: center; gap: 3px; }
        .slide-label { font-size: 0.73em; color: var(--secondary-text-color); font-weight: 500; }
        .slide-dots { display: flex; gap: 5px; }
        .slide-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--divider-color); cursor: pointer; transition: background 0.15s; }
        .slide-dot.active { background: var(--primary-color); }
        .modal-body { padding: 16px; }
        .modal-title { font-size: 1.05em; font-weight: 600; margin-bottom: 4px; }
        .modal-date { font-size: 0.78em; color: var(--secondary-text-color); margin-bottom: 12px; }
        .modal-badge {
          display: inline-block; font-size: 0.72em; font-weight: 700;
          padding: 2px 10px; border-radius: 10px; margin-bottom: 14px;
        }
        .badge-ok   { background: var(--success-color,#4caf50)22; color: var(--success-color,#4caf50); }
        .badge-fail { background: var(--error-color,#f44336)22;   color: var(--error-color,#f44336); }
        .modal-section { margin-bottom: 14px; }
        .modal-section-title {
          font-size: 0.7em; text-transform: uppercase; letter-spacing: 0.07em;
          color: var(--secondary-text-color); margin-bottom: 6px;
        }
        .detail-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px 12px; }
        .detail-item label { font-size: 0.72em; color: var(--secondary-text-color); display: block; margin-bottom: 1px; }
        .detail-item span  { font-size: 0.88em; font-weight: 500; }
        .detail-item.detail-full { grid-column: 1 / -1; }
        .tray-list { display: flex; flex-direction: column; gap: 4px; margin-top: 4px; padding-left: 8px; border-left: 2px solid var(--divider-color); }
        .tray-row  { display: flex; align-items: center; gap: 6px; font-size: 0.88em; font-weight: 500; }
        .tray-row .tray-name  { flex: 1; }
        .tray-row .tray-slot  { font-size: 0.8em; color: var(--secondary-text-color); white-space: nowrap; }
        .color-swatch {
          display: inline-block; width: 12px; height: 12px; border-radius: 50%;
          border: 1px solid var(--divider-color); vertical-align: middle; margin-right: 4px;
        }
        .close-btn {
          position: absolute; top: 8px; right: 8px;
          background: rgba(0,0,0,0.50); border: none;
          border-radius: 50%; width: 28px; height: 28px; cursor: pointer;
          font-size: 0.85em; color: #fff; z-index: 2;
          display: flex; align-items: center; justify-content: center;
        }
        .close-btn:hover { opacity: 0.75; }
      </style>
      <ha-card>
        <div class="card-header">📋 ${t(h, "history_header")}</div>
        ${history.length ? `
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th style="width:56px"></th>
                  <th>${t(h, "history_col_name")}</th>
                  <th style="text-align:right">${t(h, "history_col_duration")}</th>
                  <th style="text-align:right">${t(h, "history_col_filament")}</th>
                  <th style="text-align:right">${t(h, "history_col_energy")}</th>
                  <th style="text-align:right">${t(h, "history_col_cost")}</th>
                </tr>
              </thead>
              <tbody>${rows}</tbody>
            </table>
          </div>
        ` : `<div class="empty">${t(h, "history_empty")}</div>`}
      </ha-card>
    `;

        // Store history for detail popup
        this._historyData = history;
        this._currency = currency;

        // Lazy-load thumbnails as rows scroll into view
        this._setupThumbObserver(serial);

        // Single delegated click on table rows
        this.shadowRoot.querySelector("tbody")?.addEventListener("click", e => {
            const row = e.target.closest(".print-row");
            if (row) this._showDetail(parseInt(row.dataset.idx, 10));
        });
    }

    _setupThumbObserver(serial) {
        if (this._imgObserver) { this._imgObserver.disconnect(); this._imgObserver = null; }
        const wraps = this.shadowRoot.querySelectorAll(".thumb-wrap");
        if (!wraps.length) return;
        this._imgObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const wrap = entry.target;
                const idx = parseInt(wrap.dataset.idx, 10);
                // Already resolved (has real img tag)
                if (wrap.querySelector("img")) { this._imgObserver.unobserve(wrap); return; }
                // Cached from a previous fetch
                if (this._imgCache.has(idx)) {
                    this._applyThumb(wrap, idx);
                    this._imgObserver.unobserve(wrap);
                    return;
                }
                // Kick off a WS fetch — unobserve first to prevent duplicate calls
                if (this._imgPending.has(idx)) return;
                this._imgPending.add(idx);
                this._imgObserver.unobserve(wrap);
                this._hass.callWS({ type: "bambu_companion/get_print_images", serial, idx })
                    .then(result => {
                        this._imgPending.delete(idx);
                        const iUrl = (result.cover_image_url    || "").startsWith("data:") ? result.cover_image_url    : "";
                        const cUrl = (result.camera_snapshot_url || "").startsWith("data:") ? result.camera_snapshot_url : "";
                        if (iUrl || cUrl) {
                            this._imgCache.set(idx, { cover: iUrl, camera: cUrl });
                            const w = this.shadowRoot.querySelector(`.thumb-wrap[data-idx="${idx}"]`);
                            if (w) this._applyThumb(w, idx);
                        }
                    })
                    .catch(() => { this._imgPending.delete(idx); });
            });
        }, { threshold: 0.1, rootMargin: "100px" });
        // Only observe rows that don't already show a real image
        wraps.forEach(w => { if (!w.querySelector("img")) this._imgObserver.observe(w); });
    }

    _applyThumb(wrap, idx) {
        if (!wrap.isConnected) return;
        const cached = this._imgCache.get(idx);
        const url = cached?.cover || cached?.camera || "";
        if (url) wrap.innerHTML = `<img src="${url}" style="width:48px;height:48px;object-fit:cover;border-radius:4px;display:block;">`;
    }

    _showDetail(idx) {
        const p = this._historyData?.[idx];
        if (!p) return;
        const currency = this._currency ?? "€";
        const ok = p.status === "success" || p.success === true;

        let printName = p.name || p.project_name || p.subtask_name || "";
        if (!printName && p.gcode_file) {
            const fname = p.gcode_file.split("/").pop() || "";
            printName = fname.replace(/\.[^.]+$/, "").replace(/_/g, " ");
        }

        const ts = p.timestamp_end || p.end_time;
        const tsStart = p.timestamp_start || p.start_time;
        const dateEnd = ts ? (typeof ts === "number" ? new Date(ts * 1000) : new Date(ts)).toLocaleString() : "–";
        const dateStart = tsStart ? (typeof tsStart === "number" ? new Date(tsStart * 1000) : new Date(tsStart)).toLocaleString() : "–";

        const _makeImgArea = (imgUrl, cameraUrl) => {
            const cb = `<button class="close-btn">&#x2715;</button>`;
            if (!imgUrl && !cameraUrl)
                return `${cb}<div class="modal-img-placeholder">${ok ? "✅" : "❌"}</div>`;
            if (imgUrl && cameraUrl)
                return `${cb}
                  <img class="modal-img" id="slide-cover" src="${imgUrl}">
                  <img class="modal-img" id="slide-camera" src="${cameraUrl}" style="display:none">
                  <div class="slide-ctrl">
                    <button class="slide-btn" id="slide-prev">&#8249;</button>
                    <div class="slide-center">
                      <span class="slide-label" id="slide-label">${t(this._hass, "history_slide_preview")}</span>
                      <div class="slide-dots">
                        <span class="slide-dot active" id="dot-0"></span>
                        <span class="slide-dot" id="dot-1"></span>
                      </div>
                    </div>
                    <button class="slide-btn" id="slide-next">&#8250;</button>
                  </div>`;
            return `${cb}<img class="modal-img" src="${imgUrl || cameraUrl}">`;
        };
        const _applySlider = (imgArea) => {
            const slides  = [imgArea.querySelector("#slide-cover"), imgArea.querySelector("#slide-camera")];
            const dots    = [imgArea.querySelector("#dot-0"),       imgArea.querySelector("#dot-1")];
            const labels  = [t(this._hass, "history_slide_preview"), t(this._hass, "history_slide_camera")];
            const labelEl = imgArea.querySelector("#slide-label");
            let cur = 0;
            const go = (i) => {
                slides.forEach((s, j) => { s.style.display = j === i ? "block" : "none"; });
                dots.forEach((d, j) => d.classList.toggle("active", j === i));
                labelEl.textContent = labels[i];
                cur = i;
            };
            imgArea.querySelector("#slide-prev").addEventListener("click", e => { e.stopPropagation(); go((cur + slides.length - 1) % slides.length); });
            imgArea.querySelector("#slide-next").addEventListener("click", e => { e.stopPropagation(); go((cur + 1) % slides.length); });
            dots.forEach((d, i) => d.addEventListener("click", e => { e.stopPropagation(); go(i); }));
        };
        const imgAreaHtml = `<div class="img-area" id="popup-img-area"><button class="close-btn">&#x2715;</button><div class="modal-img-placeholder" style="height:80px">&#x23F3;</div></div>`;

        const tray = p.active_tray || {};

        // Helper: compute display info for any tray dict (active_tray or entry in trays_used)
        const trayInfo = (t) => {
            const raw = t.name || "";
            const rl  = raw.toLowerCase();
            const nameResolved = (rl === "none" || rl === "unknown" || rl === "empty" || raw === "")
                ? ""
                : (rl.startsWith("external spool") ? t(this._hass, "tray_external_spool") : raw);
            const type   = t.type || "";
            const name   = nameResolved || type || "–";
            const rawCol = t.color || "";
            const cols   = Array.isArray(t.cols) ? t.cols : [];
            const best   = (cols.length > 0 ? cols[0] : rawCol) || rawCol;
            const hex8   = best.replace(/^#/, "");
            const hexC   = (hex8.length >= 8 && hex8.slice(6, 8).toLowerCase() === "00") ? "" : hex8.slice(0, 6);
            const swatch = hexC
                ? `<span class="color-swatch" style="background:#${hexC}"></span>`
                : `<span class="color-swatch"></span>`;
            const colorDisplay = hexC ? `${swatch}#${hexC}` : "–";
            const amsIdx   = t.ams;
            const slotIdx  = t.slot;
            const amsModel = t.ams_model || "";
            const isExt    = (slotIdx != null && parseInt(slotIdx) >= 254)
                          || (amsIdx  != null && parseInt(amsIdx)  >= 254)
                          || rl.startsWith("external spool");
            const ai       = amsIdx != null ? parseInt(amsIdx) : null;
            const isHT     = ai != null && ai >= 128 && ai < 254;
            const dispNum  = isHT ? (ai - 128 + 1) : (ai != null ? ai + 1 : "?");
            let source = "–";
            if (!isExt && amsIdx != null && slotIdx != null) {
                const lbl = amsModel ? `${amsModel} ${dispNum}` : (isHT ? `AMS HT ${dispNum}` : `AMS ${dispNum}`);
                source = `${lbl}, ${t(this._hass, "tray_slot", { n: parseInt(slotIdx) + 1 })}`;
            } else if (!isExt && amsIdx != null) {
                source = amsModel ? `${amsModel} ${dispNum}` : (isHT ? `AMS HT ${dispNum}` : `AMS ${dispNum}`);
            } else if (isExt || (name && name !== "–")) {
                source = t(this._hass, "tray_external");
            }
            return { name, type: type || "–", hexC, swatch, colorDisplay, source };
        };

        // Build filament list: prefer trays_used (multi-filament aware), fall back to active_tray
        // Filter out empty external spool entries (external port with no filament type loaded)
        const notEmptyExtDetail = t => {
            const rl2 = (t.name || "").toLowerCase();
            const isExt = (t.slot != null && parseInt(t.slot) >= 254)
                       || (t.ams  != null && parseInt(t.ams)  >= 254)
                       || rl2.startsWith("external spool");
            return !isExt || !!(t.type && t.type !== "" && t.type.toLowerCase() !== "unknown");
        };
        const traysUsed = (Array.isArray(p.trays_used) && p.trays_used.length > 0)
            ? p.trays_used.filter(notEmptyExtDetail)
            : (Object.keys(tray).length > 0 ? [tray] : []);
        const trayInfos = traysUsed.map(trayInfo);

        // Job type: "print" (default) | "laser" | "cut"
        const jobType = p.job_type || "print";
        const isLaserOrCut = jobType === "laser" || jobType === "cut";

        // Primary tray (single-filament fields)
        const primary   = trayInfos[0] || {};
        const trayName  = primary.name  || "–";
        const trayType  = primary.type  || "–";
        const trayColor = primary.colorDisplay || "–";
        const source    = primary.source || "–";

        const nozzleDia = p.nozzle_diameter != null ? `${p.nozzle_diameter} mm` : "–";
        const nozzleType = translateNozzleType(this._hass, p.nozzle_type);
        const nozzleTemp = p.avg_nozzle_temp ? `${Math.round(p.avg_nozzle_temp)} °C` : "–";
        const bedType = translateBedType(this._hass, p.bed_type);
        const bedTemp = p.avg_bed_temp ? `${Math.round(p.avg_bed_temp)} °C` : "–";
        const layers = (p.layer_count > 0)
            ? (ok ? `${p.layer_count}` : `${p.current_layer || "?"} / ${p.layer_count}`)
            : "–";
        const progress = p.progress_at_end != null ? `${p.progress_at_end} %` : "–";
        const duration = p.duration_min != null ? `${Math.round(p.duration_min)} min` : "–";
        const filWeight = p.filament_weight_g != null ? `${parseFloat(p.filament_weight_g).toFixed(1)} g` : "–";
        const filCost = p.filament_cost != null ? `${parseFloat(p.filament_cost).toFixed(2)} ${currency}` : "–";
        const energyKwh = p.energy_kwh != null ? `${parseFloat(p.energy_kwh).toFixed(3)} kWh` : "–";
        const energyCost = p.energy_cost != null ? `${parseFloat(p.energy_cost).toFixed(2)} ${currency}` : "–";
        const totalCost = p.total_cost != null ? `${parseFloat(p.total_cost).toFixed(2)} ${currency}` : "–";
        const plate = translatePlate(this._hass, p.plate);
        const h = this._hass;

        const row2 = (label1, val1, label2, val2) => `
          <div class="detail-item"><label>${label1}</label><span>${val1}</span></div>
          <div class="detail-item"><label>${label2}</label><span>${val2}</span></div>`;

        // Multi-filament section HTML (hidden for laser/cut jobs – no filament used)
        const isMultiFilament = trayInfos.length > 1;
        const filamentSectionHtml = isMultiFilament
            ? `<div class="detail-item detail-full">
                <label>${t(h, "modal_filaments_count", { n: trayInfos.length })}</label>
                <div class="tray-list">
                  ${trayInfos.map(ti => `
                    <div class="tray-row">
                      <span class="color-swatch" style="${ti.hexC ? `background:#${ti.hexC}` : "background:var(--divider-color)"}"></span>
                      <span class="tray-name">${ti.name}</span>
                      <span class="tray-slot">${ti.source}</span>
                    </div>`).join("")}
                </div>
              </div>`
            : `${row2(t(h, "modal_material"), trayName, t(h, "modal_type"), trayType)}
               ${row2(t(h, "modal_color"), trayColor, t(h, "modal_source"), source)}`;

        const overlay = document.createElement("div");
        overlay.className = "modal-overlay";
        overlay.innerHTML = `
          <div class="modal">
            ${imgAreaHtml}
            <div class="modal-body">
              <div class="modal-title">${printName || (ok ? t(h, "modal_title_success") : t(h, "modal_title_failed"))}</div>
              <div class="modal-date">${t(h, "modal_finished_at")} ${dateEnd}</div>
              <span class="modal-badge ${ok ? "badge-ok" : "badge-fail"}">${ok ? t(h, "modal_badge_success") : t(h, "modal_badge_failed")} – ${progress}</span>

              ${!isLaserOrCut ? `
              <div class="modal-section">
                <div class="modal-section-title">${t(h, "modal_section_filament")}</div>
                <div class="detail-grid">
                  ${filamentSectionHtml}
                  ${row2(t(h, "modal_usage"), filWeight, t(h, "modal_material_cost"), filCost)}
                </div>
              </div>` : ""}

              ${!isLaserOrCut ? `
              <div class="modal-section">
                <div class="modal-section-title">${t(h, "modal_section_nozzle_bed")}</div>
                <div class="detail-grid">
                  ${row2(t(h, "modal_nozzle"), nozzleDia, t(h, "modal_type"), nozzleType)}
                  ${row2(t(h, "modal_nozzle_temp"), nozzleTemp, t(h, "modal_bed_type"), bedType)}
                  ${row2(t(h, "modal_bed_temp"), bedTemp, t(h, "modal_plate"), plate)}
                </div>
              </div>` : ""}

              <div class="modal-section">
                <div class="modal-section-title">📊 ${isLaserOrCut ? (jobType === "cut" ? t(h, "modal_section_cut") : t(h, "modal_section_laser")) : t(h, "modal_section_job")}</div>
                <div class="detail-grid">
                  ${row2(t(h, "modal_duration"), duration, isLaserOrCut ? t(h, "modal_layers_laser") : t(h, "modal_layers"), layers)}
                  ${row2(t(h, "modal_started"), dateStart, t(h, "modal_finished"), dateEnd)}
                </div>
              </div>

              <div class="modal-section">
                <div class="modal-section-title">${t(h, "modal_section_energy")}</div>
                <div class="detail-grid">
                  ${row2(t(h, "modal_energy"), energyKwh, t(h, "modal_energy_cost"), energyCost)}
                  ${!isLaserOrCut
                    ? row2(t(h, "modal_material_cost"), filCost, t(h, "modal_total"), totalCost)
                    : row2(t(h, "modal_total"), totalCost, "", "")}
                </div>
              </div>
            </div>
          </div>`;

        // Close button via event delegation – survives async img-area rebuild
        overlay.addEventListener("click", e => { if (e.target.closest(".close-btn")) overlay.remove(); });
        let _downOnOverlay = false;
        overlay.addEventListener("mousedown", e => { _downOnOverlay = e.target === overlay; });
        overlay.addEventListener("mouseup",   e => { if (_downOnOverlay && e.target === overlay) overlay.remove(); });
        this.shadowRoot.appendChild(overlay);
        // Images are stripped from sensor attributes to stay below HA's 16 kB limit.
        // Fetch them lazily via WebSocket when the popup is open.
        const _serial = (this._config?.serial ?? "").toLowerCase();
        this._hass.callWS({ type: "bambu_companion/get_print_images", serial: _serial, idx })
            .then(result => {
                const imgArea = overlay.querySelector("#popup-img-area");
                if (!imgArea || !overlay.isConnected) return;
                const iUrl = (result.cover_image_url    || "").startsWith("data:") ? result.cover_image_url    : "";
                const cUrl = (result.camera_snapshot_url || "").startsWith("data:") ? result.camera_snapshot_url : "";
                imgArea.innerHTML = _makeImgArea(iUrl, cUrl);
                if (iUrl && cUrl) _applySlider(imgArea);
            })
            .catch(() => {
                const imgArea = overlay.querySelector("#popup-img-area");
                if (imgArea) imgArea.innerHTML = `<button class="close-btn">&#x2715;</button><div class="modal-img-placeholder">${ok ? "✅" : "❌"}</div>`;
            });
    }

    getCardSize() { return 5; }
    getGridOptions() { return { columns: 12, rows: 8, min_columns: 6, min_rows: 4 }; }
    static getStubConfig() { return { serial: "", max_entries: 20, max_height: 400 }; }
    static getConfigElement() { return document.createElement("bambu-companion-history-card-editor"); }
}


// ── History Card Editor ───────────────────────────────────────────────────────

class BambuCompanionHistoryCardEditor extends HTMLElement {
    constructor() { super(); this.attachShadow({ mode: "open" }); }

    setConfig(config) { this._config = config; this._render(); }
    set hass(hass) { this._hass = hass; this._render(); }

    _fire() {
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config }, bubbles: true, composed: true }));
    }

    _render() {
        if (!this._hass) return;
        const c = this._config || {};
        const printers = _findPrinters(this._hass);

        this.shadowRoot.innerHTML = `
      <style>${SHARED_EDITOR_STYLE}</style>
      <div class="row">
        <label>${t(this._hass, "editor_printer")}</label>
        ${_printerSelect(printers, c.serial ?? "")}
      </div>
      <div class="row">
        <label>${t(this._hass, "editor_max_entries")}</label>
        <input id="max_entries" type="number" min="0" step="5" placeholder="20">
      </div>
      <div class="row">
        <label>${t(this._hass, "editor_max_height")}</label>
        <input id="max_height" type="number" min="0" step="50" placeholder="400">
      </div>`;

        const sel = this.shadowRoot.getElementById("serial");
        sel.value = c.serial ?? "";
        sel.addEventListener("change", e => { this._config = { ...this._config, serial: e.target.value }; this._fire(); });

        const inp = this.shadowRoot.getElementById("max_entries");
        inp.value = c.max_entries ?? 20;
        inp.addEventListener("change", e => {
            this._config = { ...this._config, max_entries: parseInt(e.target.value, 10) || 0 };
            this._fire();
        });

        const inpH = this.shadowRoot.getElementById("max_height");
        inpH.value = c.max_height ?? 400;
        inpH.addEventListener("change", e => {
            this._config = { ...this._config, max_height: parseInt(e.target.value, 10) || 0 };
            this._fire();
        });
    }
}


// ── Register ──────────────────────────────────────────────────────────────────

customElements.define("bambu-companion-overview-card", BambuCompanionOverviewCard);
customElements.define("bambu-companion-overview-card-editor", BambuCompanionOverviewCardEditor);
customElements.define("bambu-companion-maintenance-card", BambuCompanionMaintenanceCard);
customElements.define("bambu-companion-maintenance-card-editor", BambuCompanionMaintenanceCardEditor);
customElements.define("bambu-companion-history-card", BambuCompanionHistoryCard);
customElements.define("bambu-companion-history-card-editor", BambuCompanionHistoryCardEditor);

window.customCards = window.customCards || [];
window.customCards.push(
    {
        type: "bambu-companion-overview-card",
        name: t(null, "card_overview_name"),
        description: t(null, "card_overview_desc"),
        preview: true,
    },
    {
        type: "bambu-companion-maintenance-card",
        name: t(null, "card_maintenance_name"),
        description: t(null, "card_maintenance_desc"),
        preview: true,
    },
    {
        type: "bambu-companion-history-card",
        name: t(null, "card_history_name"),
        description: t(null, "card_history_desc"),
        preview: true,
    }
);

console.info(
    `%c BAMBU-COMPANION-CARDS %c v${VERSION} `,
    "color:#fff;background:#03a9f4;font-weight:bold;padding:2px 4px;border-radius:3px 0 0 3px",
    "color:#03a9f4;font-weight:bold;padding:2px 4px;border:1px solid #03a9f4;border-radius:0 3px 3px 0"
);
