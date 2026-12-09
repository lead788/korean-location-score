'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	getSiteScore: { path: "/rest/geo_site_score", method: "POST" },
	analyzeNeighborhood: { path: "/rest/geo_neighborhood", method: "POST" },
};

/** 입지 종합 점수 */
function getSiteScore(input, options) {
	return request(OPS.getSiteScore, input, options);
}

/** 주변 생활시설 분석 */
function analyzeNeighborhood(input, options) {
	return request(OPS.analyzeNeighborhood, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		getSiteScore: bind(getSiteScore),
		analyzeNeighborhood: bind(analyzeNeighborhood),
	};
}

module.exports = getSiteScore;
module.exports.default = getSiteScore;
Object.assign(module.exports, { getSiteScore, analyzeNeighborhood, createClient, ApickError });
