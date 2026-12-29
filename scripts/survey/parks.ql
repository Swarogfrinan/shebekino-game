[out:json][timeout:120];
rel(4759653);map_to_area->.town;
(
 rel(area.town)["leisure"~"^(park|stadium|garden|sports_centre|nature_reserve|playground)$"];
 rel(area.town)["landuse"~"^(forest|grass|meadow|allotments|cemetery|orchard|recreation_ground)$"];
 rel(area.town)["natural"~"^(wood|scrub|sand|beach|grassland|wetland)$"];
 way(area.town)["tourism"~"^(theme_park|zoo|attraction)$"];
 nwr(area.town)["historic"~"^(memorial|monument)$"];
 way(area.town)["landuse"~"^(village_green|flowerbed|brownfield|plant_nursery)$"];
);
out geom;
