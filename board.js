import { exportedAt, findTruck, trucks } from './shipments.js';
import { formatTime, statusLabel } from './format.js';

console.log(`Data as of ${formatTime(exportedAt)} (updates nightly at 2 AM)`);

trucks.forEach(truck => {
  console.log(
    `${truck.truck.padEnd(10)} ${truck.dock.padEnd(10)} ${statusLabel(truck.status).padEnd(14)} ${formatTime(truck.updatedAt)}`
  );
});

function showTruck(id) {
  const truck = findTruck(id);
  if (truck)
    console.log(`Truck ${id} is ${statusLabel(truck.status).toLowerCase()}`);
  else console.log(`Truck ${id} is not found`);
}

showTruck('9999');
showTruck('4471');
