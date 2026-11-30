import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 5000,
  duration: '100h',
  thresholds: {
    http_req_failed: ['rate<0.2'],
    http_req_duration: ['p(95)<5000'],
  },
};

export default function () {
  const res = http.get('https://iapps.ir');
  check(res, {
    'status is 200': (r) => r.status === 200,
    'response time < 5s': (r) => r.timings.duration < 5000,
  });
  sleep(0.1);
}
