// Shared MDC North Campus (OSM CAD) default layout preset for the 3D Digital Twin.
// Runs synchronously before app.js so every team member's browser opens with the exact
// same station/dock coordinates, building labels, depot position, fleet toggles, and
// visibility settings without requiring manual localStorage setup.
(function seedMdcCampusLayoutDefaults() {
  try {
    const PRESET_VERSION = 'mdc_campus_osm_v1';
    if (localStorage.getItem('mdc_campus_layout_preset') === PRESET_VERSION) return;

    const defaults = {
      active_scan: 'mdc_north_campus_osm.glb',
      sim_speed: '2',
      'astar_ribbons_mdc_north_campus_osm.glb': 'off',
      custom_mdc_depot_position: JSON.stringify({ x: -8.53, z: -0.178 }),
      active_sim_fleet_enabled: JSON.stringify({
        'AMR-01': true,
        'AMR-02': true,
        'AMR-03': true,
        'AMR-04': true,
        'AMR-05': true,
        'AMR-06': true,
        'UAV-01': true,
        'UAV-02': true,
        'UAV-03': true,
        'HUM-01': false
      }),
      'station_visibility_mdc_north_campus_osm.glb': JSON.stringify({
        inventory: false,
        electronics: false,
        testing: false,
        charger: false,
        helipad: true,
        dock1: true
      }),
      'custom_station_positions_mdc_north_campus_osm.glb': JSON.stringify({
        inventory: { x: -0.361, y: 0.05, z: 3.508 },
        electronics: { x: -6.422, y: 0.05, z: 7.229 },
        testing: { x: 5.556, y: 0.05, z: -0.839 },
        charger: { x: -6.378, y: 0.05, z: 7.12 },
        helipad: { x: -6.42, y: 0.05, z: 7.147 },
        dock1: { x: -4.507, y: 0.05, z: -7.496 },
        dock2: { x: -4.478, y: 0.05, z: -8.413 },
        dock3: { x: -7.164, y: 0.05, z: -8.54 },
        dock4: { x: -7.256, y: 0.05, z: -7.631 },
        dock5: { x: -6.021, y: 0.05, z: -7.498 },
        dock6: { x: -5.941, y: 0.05, z: -8.512 }
      }),
      'custom_building_positions_mdc_north_campus_osm.glb': JSON.stringify({
        'bldg-1': { dropoff: { x: 5.229, y: 0.05, z: -0.075 }, center: { x: 3.604, y: 1.25, z: -0.042 } },
        'bldg-2': { dropoff: { x: 2.395, y: 0.05, z: 3.711 }, center: { x: 1.727, y: 1.2, z: 2.478 } },
        'bldg-3': { dropoff: { x: 1.399, y: 0.05, z: -1.493 }, center: { x: 1.332, y: 1.1, z: -1.994 } },
        'bldg-4': { dropoff: { x: 4.377, y: 0.05, z: -5.445 }, center: { x: 2.943, y: 1.1, z: -5.247 } },
        'bldg-5': { dropoff: { x: -1.085, y: 0.05, z: 3.751 }, center: { x: -1.168, y: 1.15, z: 2.352 } },
        'bldg-6': { dropoff: { x: 2.905, y: 0.05, z: -3.712 }, center: { x: 2.855, y: 1.15, z: -2.647 } },
        'bldg-7': { dropoff: { x: -0.995, y: 0.05, z: -1.373 }, center: { x: -0.753, y: 1.1, z: -2.384 } },
        'bldg-8': { dropoff: { x: 2.29, y: 0.05, z: -8.471 }, center: { x: 2.598, y: 1.1, z: -7.676 } },
        'bldg-9': { dropoff: { x: -4.463, y: 0.05, z: -2.576 }, center: { x: -3.722, y: 1.05, z: -1.913 } },
        'bldg-a': { dropoff: { x: -3.787, y: 0.05, z: 0.109 }, center: { x: -3.933, y: 1.3, z: 0.66 } },
        'bldg-20': { dropoff: { x: 0.277, y: 0.05, z: -6.975 }, center: { x: 0.427, y: 0.9, z: -8.3 } },
        'bldg-33': { dropoff: { x: 6.686, y: 0.05, z: -8.487 }, center: { x: 7.552, y: 0.9, z: -8.783 } }
      }),
      'lab_calibration_mdc_north_campus_osm.glb': JSON.stringify({
        metersPerUnit: 5,
        meshScale: 1,
        meshRotY: 0,
        meshOffsetX: 0,
        meshOffsetY: 0,
        meshOffsetZ: 0,
        boundWidth: 23.7,
        boundDepth: 21.6
      }),
      'furniture_edits_mdc_north_campus_osm.glb': JSON.stringify({
        boxes: {},
        deleted: [
          'campus-lake',
          'campus-bldg-1000',
          'campus-bldg-2000',
          'campus-bldg-3000',
          'campus-bldg-4000',
          'campus-lehman',
          'campus-science'
        ]
      }),
      'custom_waypoints_mdc_north_campus_osm.glb': JSON.stringify({
        'AMR-01': [{ x: -5.041, y: 0.05, z: -4.297 }, { x: -4.441, y: 0.05, z: -3.697 }],
        'AMR-02': [{ x: -5.041, y: 0.05, z: -4.297 }, { x: -4.441, y: 0.05, z: -3.697 }],
        'AMR-03': [{ x: -5.041, y: 0.05, z: -4.297 }, { x: -4.441, y: 0.05, z: -3.697 }],
        'AMR-04': [{ x: 2.2, y: 0.05, z: -0.05 }, { x: -0.2, y: 0.05, z: -1.3 }, { x: -3.5, y: 0.05, z: 0.4 }],
        'AMR-05': [{ x: -3.5, y: 0.05, z: 0.4 }, { x: -2.55, y: 0.05, z: 1.32 }, { x: 0.8, y: 0.05, z: 1.32 }, { x: -0.2, y: 0.05, z: -1.3 }],
        'AMR-06': [{ x: 2.2, y: 0.05, z: -0.05 }, { x: 2.2, y: 0.05, z: 1.32 }, { x: -2.55, y: 0.05, z: 1.32 }, { x: -2.55, y: 0.05, z: -1.3 }],
        'UAV-01': [{ x: -4.623, y: 2.6, z: -4.039 }, { x: 3.667, y: 2.6, z: -3.323 }, { x: 5.255, y: 1.9, z: 3.654 }, { x: -3.874, y: 1.9, z: 4.284 }],
        'UAV-02': [{ x: -2.55, y: 2.7, z: 1.32 }, { x: 2.2, y: 2.7, z: -0.05 }, { x: -0.2, y: 2.8, z: -1.3 }, { x: -3.5, y: 2.6, z: 0.4 }],
        'UAV-03': [{ x: 2.2, y: 3.1, z: -0.05 }, { x: -0.2, y: 3.1, z: -1.3 }, { x: -3.5, y: 3, z: 0.4 }, { x: 0.8, y: 2.9, z: 1.32 }],
        'HUM-01': [{ x: -5.041, y: 0.05, z: -4.297 }, { x: -4.441, y: 0.05, z: -3.697 }]
      })
    };

    for (const [k, v] of Object.entries(defaults)) {
      localStorage.setItem(k, v);
    }
    localStorage.setItem('mdc_campus_layout_preset', PRESET_VERSION);
  } catch (e) {
    // Ignore storage errors in private/restricted browsing modes
  }
})();
