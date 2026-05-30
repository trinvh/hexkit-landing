# Hexkit landing page — common tasks.
# Override the package manager with: make <target> PM=npm

PM ?= pnpm

.DEFAULT_GOAL := help
.PHONY: help install dev build preview typecheck deploy deploy-dry clean

help: ## Show this help
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) \
		| awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-12s\033[0m %s\n", $$1, $$2}'

install: ## Install dependencies
	$(PM) install

dev: ## Start the Vite dev server
	$(PM) run dev

build: ## Type-check and build the static site to dist/
	$(PM) run build

preview: build ## Build, then preview the production bundle locally
	$(PM) run preview

typecheck: ## Run the TypeScript type checker
	$(PM) run typecheck

deploy: build ## Build and deploy to Cloudflare (requires `wrangler login`)
	$(PM) exec wrangler deploy

deploy-dry: build ## Build and validate the deploy without publishing
	$(PM) exec wrangler deploy --dry-run

clean: ## Remove build output and local caches
	rm -rf dist node_modules/.vite .wrangler
