# 🚔 Crimora Prototype - Crime Tracking System

A real-time crime tracking system for Lahore with interactive heatmap visualization.

## Project Structure

```
Prototype/
├── backend/               # Node.js/Express API server
│   ├── models/           # Data models (FIR, areas, crime types)
│   ├── routes/           # API endpoints
│   ├── utils/            # FIR generator and utilities
│   ├── server.js         # Main server file
│   └── package.json      # Dependencies
│
├── frontend/             # React.js frontend application
│   ├── public/           # Static files
│   ├── src/
│   │   ├── components/   # React components (Map, Stats)
│   │   ├── App.js        # Main app component
│   │   └── index.js      # Entry point
│   └── package.json      # Dependencies
│
└── data/                 # Data storage (for future)
```

## Features

✅ **Backend**
- Express.js REST API
- 10 Lahore areas with GPS coordinates
- FIR (First Information Report) data model with location, type, and timestamp
- Dummy FIR generation algorithm
- Random assignment of FIRs to areas and crime types
- Real-time heatmap data aggregation
- CORS enabled for frontend communication

✅ **Frontend**
- React.js with Leaflet map integration
- Interactive OpenStreetMap visualization
- Crime heatmap with color-coded intensity levels
- Real-time statistics panel
- Crime breakdown by type
- Top 5 hotspots ranking
- Auto-generation controls
- Live data updates every 10 seconds

## Installation & Setup

### Backend Setup
```bash
cd backend
npm install
npm start
```
Backend runs on `http://localhost:5000`

### Frontend Setup
```bash
cd frontend
npm install
npm start
```
Frontend runs on `http://localhost:3000`

## API Endpoints

### Areas
- `GET /api/areas` - Get all Lahore areas
- `GET /api/areas/:id` - Get specific area

### FIRs
- `GET /api/firs` - Get all FIRs
- `GET /api/firs/heatmap/data` - Get heatmap data (aggregated)
- `GET /api/firs/time-range/:minutes` - Get FIRs in time range
- `GET /api/firs/area/:areaName` - Get FIRs by area
- `GET /api/firs/crime-type/:crimeType` - Get FIRs by crime type
- `POST /api/firs/generate` - Generate random FIR
- `POST /api/firs/clear` - Clear all FIRs (testing)

## Lahore Areas Covered

1. Gulberg III (31.5282, 74.3414)
2. Defence (31.5038, 74.3345)
3. Iqbal Town (31.5369, 74.3242)
4. Lahore Cantonment (31.5404, 74.3116)
5. Mall Road (31.5461, 74.3271)
6. Data Gunj Bakhsh (31.5695, 74.3117)
7. Mozang (31.5584, 74.2973)
8. Ravi Road (31.5550, 74.2845)
9. Samanabad (31.5731, 74.3378)
10. Thokar Niaz Baig (31.5196, 74.3642)

## Crime Types

- Theft
- Robbery
- Burglary
- Assault
- Harassment
- Fraud
- Traffic Violation
- Drug Related

## How to Use

1. Start both backend and frontend
2. Click **"Start Auto-Generate"** to begin generating random FIRs
3. Watch the map heatmap update in real-time
4. View crime statistics on the right panel
5. Use **"Generate FIR"** for manual FIR creation
6. Use **"Clear All"** to reset data

## Technologies Used

- **Backend**: Node.js, Express.js
- **Frontend**: React.js, Leaflet.js, Axios
- **Map**: OpenStreetMap with Leaflet
- **Styling**: CSS3

## Future Enhancements

- Database integration (MongoDB)
- User authentication
- Advanced filtering options
- Real FIR database integration
- Mobile app
- Analytics dashboard
- Predictive heatmap analysis

## Demo Ready ✅

The system is fully functional and ready for approval demonstration. All 10 tasks completed:

1. ✅ Setup basic frontend & backend
2. ✅ Prepare Lahore areas with coordinates
3. ✅ Integrate Lahore map
4. ✅ Display crime heatmap on map
5. ✅ Design FIR data format
6. ✅ Create backend algorithm to generate dummy FIRs
7. ✅ Randomly assign FIRs to areas and crime types
8. ✅ Auto-generate FIRs at fixed time intervals
9. ✅ Fetch FIR data and update heatmap in real-time
10. ✅ Test live update demo for approval

---

**Ready to launch!** 🚀
