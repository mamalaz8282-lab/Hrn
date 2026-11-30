 import http from 'k6/http';
import { check } from 'k6';

export const options = {
  vus: 1,
  iterations: 1,
};

export default function () {
  const response = http.get('https://iapps.ir', {
    timeout: '10s',
  });

  check(response, {
    'site responds successfully': (res) => res.status >= 200 && res.status < 400,
  });
}

