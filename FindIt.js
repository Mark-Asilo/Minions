
const reports = [
  { id: 1, item: "Hydro Flask (Blue)", location: "Main Library", status: "Unclaimed", daysPosted: 1 },
  { id: 2, item: "Student ID Card", location: "Cafeteria", status: "Claimed", daysPosted: 3 },
  { id: 3, item: "AirPods Pro Case", location: "Engineering Bldg", status: "Unclaimed", daysPosted: 2 },
  { id: 4, item: "Black Umbrella", location: "Gymnasium", status: "Unclaimed", daysPosted: 5 },
  { id: 5, item: "Scientific Calculator", location: "Room 304", status: "Claimed", daysPosted: 4 }
];


const reportedItems = reports.map((r) => r.item);
console.log("1. Reported items:", reportedItems);

const unclaimedItems = reports.filter((r) => r.status === "Unclaimed");
console.log("2. Still waiting to be claimed:", unclaimedItems);

const totalDaysListed = reports.reduce((sum, r) => sum + r.daysPosted, 0);
console.log("3. Combined days listed:", totalDaysListed);