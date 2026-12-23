import * as THREE from "three";

/**
 * Converts geographic latitude / longitude (degrees) into a 3D Cartesian point
 * on a sphere aligned with equirectangular canvas texture UVs (Three.js SphereGeometry).
 */
export function latLngToVector3(
  lat: number,
  lng: number,
  radius: number
): THREE.Vector3 {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lng + 180) * Math.PI) / 180;

  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);

  return new THREE.Vector3(x, y, z);
}

/**
 * Generates an elevated geodesic Bezier arc curve between two lat/lng coordinates.
 */
export function createArcPoints(
  startLat: number,
  startLng: number,
  endLat: number,
  endLng: number,
  radius: number,
  segments = 64
): THREE.Vector3[] {
  const start = latLngToVector3(startLat, startLng, radius);
  const end = latLngToVector3(endLat, endLng, radius);

  const distance = start.distanceTo(end);
  const mid = start.clone().add(end).multiplyScalar(0.5);
  // Arc altitude scales gracefully with chord distance
  const altitude = radius + Math.min(0.85, Math.max(0.24, distance * 0.28));
  mid.normalize().multiplyScalar(altitude);

  const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
  return curve.getPoints(segments);
}
