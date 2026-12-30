[out:json][timeout:60];
(
 way["barrier"](50.39718,36.87943,50.40232,36.88532);
 way["leisure"](50.39718,36.87943,50.40232,36.88532);
 way["sport"](50.39718,36.87943,50.40232,36.88532);
 way["amenity"~"school|kindergarten|parking"](50.39718,36.87943,50.40232,36.88532);
 nwr["building"~"grandstand|stadium|roof|transformer_tower"](50.39718,36.87943,50.40232,36.88532);
 node["barrier"](50.39718,36.87943,50.40232,36.88532);
);
out geom;
