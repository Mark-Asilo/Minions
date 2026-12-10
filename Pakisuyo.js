const tasks = [
  { id: 1, title: "Buy iced coffee at canteen", type: "Errand", location: "Canteen", points: 10, accepted: true, minutesLeft: 20 },
  { id: 2, title: "Study buddy for Calculus quiz", type: "Study", location: "Main Library", points: 25, accepted: false, minutesLeft: 90 },
  { id: 3, title: "Print 20-page report", type: "Errand", location: "Print Shop", points: 15, accepted: false, minutesLeft: 35 },
  { id: 4, title: "Need 1 member for group project", type: "Group Work", location: "Room 204", points: 40, accepted: true, minutesLeft: 240 },
  { id: 5, title: "Borrow a scientific calculator", type: "Errand", location: "Engineering Bldg", points: 12, accepted: false, minutesLeft: 15 },
];

const titles = tasks.map((t) => t.title);
console.log("1. Tasks on the board:", titles);

const urgent = tasks
  .filter((t) => !t.accepted && t.minutesLeft <= 35)
  .map((t) => `${t.title} (${t.minutesLeft} min left)`);
console.log("2. Urgent tasks nobody accepted yet:", urgent);

const pointsUp = tasks
  .filter((t) => !t.accepted)
  .reduce((sum, t) => sum + t.points, 0);
console.log("3. Points still up for grabs:", pointsUp);
