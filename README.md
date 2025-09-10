# Abu Dhabi Amenities Search (Parks & Hospitals)

This project is a **web map application** built with the [ArcGIS API for JavaScript 4.29](https://developers.arcgis.com/javascript/).  
It allows users to search for **parks** and **hospitals** in Abu Dhabi from a local GeoJSON dataset, with results filtered on the map and displayed with custom markers.

---

## 📂 Project Structure

```
project-root/
│
├── index.html                     # Main HTML file (UI + container for map)
├── script.js                      # JavaScript logic for map, search & filtering
├── abu_dhabi_amenities.geojson    # Local dataset of amenities (Parks & Hospitals)
└── README.md                      # Documentation
```

---

## ⚙️ Setup Instructions

1. **Clone or copy the project files** into a single folder.

2. **Run locally**  
   Since the project loads a local `.geojson`, it must be served via a local server (browsers block `file://` requests).  

   - Or using **VS Code Live Server**:  
     Install the extension, right-click `index.html` → **Open with Live Server**.

3. The map will open centered on **Abu Dhabi** and show all amenities.

---

## 🔍 Features

- Displays **parks** (green markers) and **hospitals** (red markers) from the GeoJSON file.
- Custom **search widget**:
  - Search by `Name` or `Type`.
  - Accepts flexible keywords like:
    - `"park"`, `"parks"`, `"garden"`,`"show park"`, `" show parks"`, `"par"` → shows **Parks**
    - `"hospital"`, `"hospitals"`, `"clinic"`,`" find hospital"`, `"find hospitals"`, `"hosp"`, → shows **Hospitals**
  - Location filter example: `"corniche parks"`
- Displays the **number of results** (e.g., `5 Parks found`).
- Zooms to the matching results.
- Clears message when the search box is empty after click on search button then search next amenity.

---

## 🗂️ Dataset

The app uses a local file: **`abu_dhabi_amenities.geojson`**  

**Required fields:**
- `Name` → Name of the amenity (string)
- `Type` → Either `"Park"` or `"Hospital"`

**Example record:**
```json
{
  "type": "Feature",
  "properties": {
    "Name": "Mushrif Central Park",
    "Type": "Park"
  },
  "geometry": {
    "type": "Point",
    "coordinates": [54.395, 24.445]
  }
}
```

---

## 🎨 Customization

- **Marker style** → defined in `script.js` under `renderer`:
  ```js
  { value: "Park", symbol: { type: "simple-marker", color: "green", size: 14 } },
  { value: "Hospital", symbol: { type: "simple-marker", color: "red", size: 14 } }
  ```

- **Basemap** → can be changed in `script.js`:
  ```js
  basemap: "streets-navigation-vector"
  ```
  Other options: `"satellite"`, `"hybrid"`, `"dark-gray-vector"`, `"topo-vector"`.

---

## 🚀 Future Improvements

- Add more categories (e.g., **schools**, **malls**).
- Show results in a **side list panel** with clickable items.
- Host data on ArcGIS Online instead of local GeoJSON for scalability.

---

## 👩‍💻 Author

Renuka-Developed as a demo project using **ArcGIS API for JavaScript 4.29**.
