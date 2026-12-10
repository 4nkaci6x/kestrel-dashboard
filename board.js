import { trucks } from './shipments.js';

console.log('Data as of 01:47 (updates nightly at 2 AM)');

trucks.forEach(truck => {
  console.log(
    `Truck: ${truck.truck} Dock: ${truck.dock} Status: ${truck.status} UpdatedAt: ${truck.updatedAt}`
  );
});
