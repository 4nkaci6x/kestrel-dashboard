import { readFileSync } from 'node:fs';

const shipments = JSON.parse(readFileSync('shipments.json', 'utf8'));

export const { exportedAt, trucks } = shipments;

export function findTruck(id) {
  const foundTruck = trucks.find(truck => {
    return truck.truck === id;
  });
  if (!foundTruck) return `Truck ${id} not found`;
  return `Truck ${id} is ${foundTruck.status}`;
}
