[out:json][timeout:120];
rel(4759653);map_to_area->.town;
(
 rel(area.town)["type"="restriction"];
 node(area.town)["railway"~"^(level_crossing|crossing)$"];
 node(area.town)["highway"~"^(give_way|stop|turning_circle|turning_loop|speed_camera|traffic_mirror|motorway_junction|street_lamp|milestone|crossing|traffic_signals|bus_stop|mini_roundabout)$"];
 node(area.town)["barrier"~"^(lift_gate|bollard|gate|swing_gate|block)$"];
 node(area.town)["traffic_calming"];
 node(area.town)["natural"="tree"];
 way(area.town)["natural"="tree_row"];
 way(area.town)["barrier"~"^(fence|hedge|guard_rail|retaining_wall|wall)$"];
);
out geom;
