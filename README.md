### A map of Vladivostok for a particular purpose

## Download from OSM
https://overpass-api.de/api/map?bbox=131.75,42.9,132.4944,43.3497

```bash
# try the configured Overpass mirrors and update vladivostok.osm only after validation
python3 download_map.py
python3 extract_streets.py
```

The downloader uses the query in `vladivostok.overpassql` and tries the mirrors below in order. It accepts a response only when it is sufficiently large, valid OSM XML, and contains map elements. Use `--min-bytes` or `--timeout` to adjust the checks.
```bash
python3 download_map.py
python3 extract_streets.py
```

**MapTiler Cloud** allows you to upload a GeoJSON and get vector tiles out of it.
See https://cloud.maptiler.com/tiles/019cd963-582d-7b02-8fbc-840bd9582951/ 

Mirror sites:
* https://overpass.kumi.systems/api/
* https://maps.mail.ru/osm/tools/overpass/api/
* https://overpass.osm.rambler.ru/cgi/
* https://overpass.private.coffee/api/
* https://overpass-api.de/api/
* http://overpass.openstreetmap.fr/api/ # unavailable

Source: https://cadshift.com/blog/qgis-overpass-406-not-acceptable-mirror-endpoints/
Another: https://wiki.openstreetmap.org/wiki/Overpass_API#Public_Overpass_API_instances
