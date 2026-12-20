import http from 'k6/http';
import { check } from 'k6';
export const options = {
  stages: [
    { duration: '5s', target: 100 },
    { duration: '20s',  target: 100 },
    { duration: '5s', target: 0 },
  ],
  summaryTrendStats: ['avg', 'min', 'med', 'max', 'p(95)', 'p(99)'],
  thresholds: { http_req_duration: ['p(95)<300'] },
};
export default function () {
  const r = http.get('http://localhost:3000/v1/restaurants/1/menu');
  check(r, { 'status 200': (x) => x.status === 200 });
}
