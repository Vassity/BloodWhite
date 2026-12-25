BLOOD ?= $(HOME)/.blood/bin/blood
BLOOD_CC := $(PWD)/scripts/blood-cc
WGPU_CC := $(PWD)/scripts/wgpu-cc

.PHONY: test check lint build build-gpu clean

test:
	BLOOD_CC="$(BLOOD_CC)" $(BLOOD) test

check:
	BLOOD_CC="$(BLOOD_CC)" $(BLOOD) check

lint:
	BLOOD_CC="$(BLOOD_CC)" $(BLOOD) lint

build:
	mkdir -p dist
	BLOOD_CC="$(BLOOD_CC)" $(BLOOD) build bloodwhite.main -o dist/bloodwhite

build-gpu:
	mkdir -p dist
	BLOOD_CC="$(WGPU_CC)" $(BLOOD) build bloodwhite.main -o dist/bloodwhite

clean:
	rm -rf dist target
