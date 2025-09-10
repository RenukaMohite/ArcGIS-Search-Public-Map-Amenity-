require([
  "esri/Map",
  "esri/views/MapView",
  "esri/layers/GeoJSONLayer",
  "esri/widgets/Search"
], function(Map, MapView, GeoJSONLayer, Search) {

  const geojsonLayer = new GeoJSONLayer({
    url: "./abu_dhabi_amenities.geojson",
    renderer: {
      type: "unique-value",
      field: "Type",
      uniqueValueInfos: [
        { value: "Park", symbol: { type: "simple-marker", color: "green", size: 14, outline: { color: "white", width: 1 } } },
        { value: "Hospital", symbol: { type: "simple-marker", color: "red", size: 14, outline: { color: "white", width: 1 } } }
      ]
    },
    popupTemplate: {
      title: "{Name}",
      content: "<b>Type:</b> {Type}"
    }
  });

  const map = new Map({
    basemap: "streets-navigation-vector",
    layers: [geojsonLayer]
  });

  const view = new MapView({
    container: "viewDiv",
    map: map,
    center: [54.3773, 24.4539],
    zoom: 13
  });

  const resultBox = document.getElementById("resultBox");

  geojsonLayer.when(() => {
    view.goTo(geojsonLayer.fullExtent);

    const search = new Search({
      view: view,
      includeDefaultSources: false,
      resultGraphicEnabled: false,
      popupEnabled: false,
      sources: [
        {
          layer: geojsonLayer,
          searchFields: ["Name", "Type"],
          displayField: "Name",
          outFields: ["*"],
          name: "Amenities",
          placeholder: "Search parks or hospitals"
        }
      ]
    });

    view.ui.add(search, "top-right");

    search.on("search-complete", (event) => {
      const queryText = event.searchTerm.toLowerCase();
      let typesToSearch = [];

      // Flexible keyword matching
      if (queryText.includes("park") || queryText.includes("parks") || queryText.includes("show park") || queryText.includes("show parks") || queryText.includes("garden") || queryText.includes("par")) {
        typesToSearch.push("Park");
      }
      if (queryText.includes("hospital") || queryText.includes("hospitals") || queryText.includes("find hospital") || queryText.includes("find hospitals") || queryText.includes("clinic") || queryText.includes("hosp")) {
        typesToSearch.push("Hospital");
      }

      let whereClause = null;
      let label = "";

      if (typesToSearch.length === 1) 
      {
        whereClause = `Type = '${typesToSearch[0]}'`;
        label = typesToSearch[0] + "s";
      } 
      else if (typesToSearch.length > 1) 
      {
        whereClause = `Type IN (${typesToSearch.map(t => `'${t}'`).join(",")})`;
        label = "Parks and Hospitals";
      }

      // Optional location filter (Corniche)
      if (queryText.includes("corniche")) {
        if (whereClause) {
          whereClause += " AND Name LIKE '%Corniche%'";
        } else {
          whereClause = "Name LIKE '%Corniche%'";
        }
      }

      if (whereClause) {
        geojsonLayer.definitionExpression = whereClause;

        geojsonLayer.queryFeatures({
          where: whereClause,
          outFields: ["*"],
          returnGeometry: true
        }).then((result) => {
          if (result.features.length > 0) 
         {
            resultBox.style.display = "block";
            resultBox.innerHTML = `${result.features.length} ${label} found`;
            view.goTo(result.features.map(f => f.geometry));
          } 
          else 
            {
            resultBox.style.display = "block";
            resultBox.innerHTML = `No ${label.toLowerCase()} found`;
            geojsonLayer.definitionExpression = null;
          }
        });
      } else {
        geojsonLayer.definitionExpression = null;
        resultBox.style.display = "block";
        resultBox.innerHTML = "No results found";
      }

      // Suppress default "No results found" tooltip
      event.stopPropagation();
    });
  });
});

