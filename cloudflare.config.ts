import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "cyroth-blog",
		compatibilityDate: "2026-06-05",
		compatibilityFlags: [
			"global_fetch_strictly_public",
			"nodejs_compat",
		],
		entrypoint: "@astrojs/cloudflare/entrypoints/server",
		observability: {
			enabled: true,
		},
		env: {
			SESSION: bindings.kv({
				id: "0cd2ac7d29644aab8dee29bbbd6c3791",
			}),
			ASSETS: bindings.assets(),
		},
	},
});
