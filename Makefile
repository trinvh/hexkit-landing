# Hexkit landing page — common tasks.
# Override the package manager with: make <target> PM=npm

PM ?= pnpm
# Checkout of the Hexkit app repo, whose web build is served at /app/.
HEXKIT_DIR ?= ../hexkit-devutils

.DEFAULT_GOAL := help
.PHONY: help install dev build app-bundle app site preview typecheck deploy deploy-dry clean

help: ## Show this help
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) \
		| awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-12s\033[0m %s\n", $$1, $$2}'

install: ## Install dependencies
	$(PM) install

dev: ## Start the Vite dev server
	$(PM) run dev

build: ## Type-check and build the static site to dist/
	$(PM) run build

app-bundle: ## Build the Hexkit web app in HEXKIT_DIR (wasm + vite --mode web)
	$(MAKE) -C $(HEXKIT_DIR) web-bundle

app: ## Copy HEXKIT_DIR/dist-web into dist/app (run after build)
	HEXKIT_DIR=$(HEXKIT_DIR) node scripts/copy-app.mjs

site: build app-bundle app ## Build the landing site with the web app at /app/

preview: site ## Build everything and serve it like Cloudflare at http://localhost:8787
	$(PM) exec wrangler dev --local --port 8787

typecheck: ## Run the TypeScript type checker
	$(PM) run typecheck

deploy: site ## Build and deploy to Cloudflare (requires `wrangler login`)
	$(PM) exec wrangler deploy

deploy-dry: site ## Build and validate the deploy without publishing
	$(PM) exec wrangler deploy --dry-run

clean: ## Remove build output and local caches
	rm -rf dist node_modules/.vite .wrangler
