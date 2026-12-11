import { readFileSync } from 'node:fs';

const shipments = JSON.parse(readFileSync('shipments.json', 'utf8'));

export const { exportedAt, trucks } = shipments;

export function findTruck(id) {
  return trucks.find(truck => {
    return truck.truck === id;
  });
}
