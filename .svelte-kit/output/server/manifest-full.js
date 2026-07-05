export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	appDir: "_app",
	appPath: "_app",
	assets: new Set([]),
	mimeTypes: {},
	_: {
		client: {"start":"_app/immutable/entry/start.CWRHlYxe.js","app":"_app/immutable/entry/app.Bf8dz3CN.js","imports":["_app/immutable/entry/start.CWRHlYxe.js","_app/immutable/chunks/entry.BWD-h7tL.js","_app/immutable/chunks/scheduler.BNuPm1ge.js","_app/immutable/entry/app.Bf8dz3CN.js","_app/immutable/chunks/scheduler.BNuPm1ge.js","_app/immutable/chunks/index.DVM2k_uD.js"],"stylesheets":[],"fonts":[],"uses_env_dynamic_public":false},
		nodes: [
			__memo(() => import('./nodes/0.js')),
			__memo(() => import('./nodes/1.js')),
			__memo(() => import('./nodes/2.js')),
			__memo(() => import('./nodes/3.js')),
			__memo(() => import('./nodes/4.js'))
		],
		routes: [
			{
				id: "/[locale]",
				pattern: /^\/([^/]+?)\/?$/,
				params: [{"name":"locale","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,2,], errors: [1,,], leaf: 3 },
				endpoint: null
			},
			{
				id: "/[locale]/tours/[tourId]",
				pattern: /^\/([^/]+?)\/tours\/([^/]+?)\/?$/,
				params: [{"name":"locale","optional":false,"rest":false,"chained":false},{"name":"tourId","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,2,], errors: [1,,], leaf: 4 },
				endpoint: null
			}
		],
		matchers: async () => {
			
			return {  };
		},
		server_assets: {}
	}
}
})();
