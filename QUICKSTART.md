# Quick Start Guide

## Prerequisites
- Node.js 14+ installed
- npm package manager

## One-Time Setup

### 1. Install Backend Dependencies
```powershell
cd backend
npm install
```

### 2. Install Frontend Dependencies
```powershell
cd ../frontend
npm install
```

## Running the Application

### Terminal 1 - Start Backend Server
```powershell
cd backend
npm start
```
✅ Backend will start on http://localhost:5000

### Terminal 2 - Start Frontend Development Server
```powershell
cd frontend
npm start
```
✅ Frontend will open on http://localhost:3000

## Testing the Application

1. **Open Browser**: Navigate to http://localhost:3000
2. **Start Auto-Generate**: Click "▶ Start Auto-Generate" button
3. **Watch the Magic**: 
   - FIRs generate every 5 seconds
   - Heatmap updates every 10 seconds
   - Map circles grow in size/intensity as crime increases
   - Statistics panel updates in real-time

## Manual Testing

**Generate Single FIR**: Click "+ Generate FIR" button

**Clear All Data**: Click "🗑 Clear All" button

**Test API Directly** (using PowerShell):
```powershell
# Get all FIRs
Invoke-WebRequest -Uri "http://localhost:5000/api/firs" -Method GET

# Get heatmap data
Invoke-WebRequest -Uri "http://localhost:5000/api/firs/heatmap/data" -Method GET

# Generate random FIR
Invoke-WebRequest -Uri "http://localhost:5000/api/firs/generate" -Method POST

# Get all areas
Invoke-WebRequest -Uri "http://localhost:5000/api/areas" -Method GET
```

## Expected Behavior

✅ **Auto-Generation Mode**
- Every 5 seconds: New FIR created at random location in random area
- Every 10 seconds: Heatmap updates with new counts
- Map circles change color (green → yellow → orange → red) based on intensity
- Statistics panel shows real-time crime breakdown
- Top 5 hotspots rank updates

✅ **Heatmap Color Legend**
- 🟢 Green: Low crime (0-20%)
- 🟡 Yellow: Medium crime (20-40%)
- 🟠 Orange: High crime (40-60%)
- 🔴 Tomato: Very High crime (60-80%)
- 🔴 Red: Critical crime (80-100%)

## Troubleshooting

**Port 5000 already in use?**
- Edit `backend/.env` and change PORT to 5001

**Port 3000 already in use?**
- React will ask to use 3001

**Module not found errors?**
- Delete `node_modules` folder
- Run `npm install` again

**CORS errors?**
- Ensure backend is running on port 5000
- Check proxy in `frontend/package.json` points to 5000

---

Ready for demo! 🎯
