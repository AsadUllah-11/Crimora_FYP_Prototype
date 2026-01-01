// FIR Data Model - Enhanced
class FIR {
  constructor(id, location, type, timestamp, area) {
    this.id = id;
    this.location = location; // { lat, lng }
    this.type = type; // Crime type
    this.timestamp = timestamp;
    this.area = area;
    this.description = ''; // Optional description
    this. reportedBy = ''; // Optional reporter info
    this.status = 'Reported'; // Default status
  }
}

module.exports = FIR;