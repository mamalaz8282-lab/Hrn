import http from 'k6/http';
import { sleep } from 'k6';

export const options = {
  vus: 50,
  iterations: 5000,
};

export default function () {
  http.get('https://iapps.ir');
  sleep(0.2);
}
 
