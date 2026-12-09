// Browser replacement for the Node.js "https" module, used by ui5-tooling-modules when bundling.
// The default replacement treats "https" like "http" and requests the page's protocol,
// so on http://localhost the request would go to http:// - this override enforces https:.
import http from "http";

export function request(options, callback) {
	return http.request(Object.assign({ protocol: "https:" }, options), callback);
}

export function get(options, callback) {
	const req = request(options, callback);
	req.end();
	return req;
}

export default Object.assign({}, http, { request, get });
