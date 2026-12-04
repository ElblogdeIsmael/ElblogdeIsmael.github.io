# ==========================
# Makefile de asignatura — DFIN Casos Ordinaria
# ==========================

PROJECT = DFIN_Casos_Ordinaria

TEMPLATE_DIR = ../../../../../extraFiles

TEX_TEMPLATE = $(TEMPLATE_DIR)/preambulos_oficiales/estilo.latex
METADATA = $(TEMPLATE_DIR)/preambulos_oficiales/metadata.yaml

export TEXINPUTS := .:$(TEMPLATE_DIR)//:$(TEXINPUTS)

SRC = $(shell find src -path src/tex -prune -o -name '*.md' -print | sort)
TEXSRC = $(shell find src -name '*.tex')
MEDIA = $(wildcard media/*)

OUTDIR = build
PDF = $(OUTDIR)/$(PROJECT).pdf
TEX = $(OUTDIR)/$(PROJECT).tex

PDF_ENGINE = latexmk
PDF_OPTIONS = -pdf -shell-escape -outdir=$(OUTDIR)

all: $(PDF)

$(PDF): $(TEX)
	@echo "Compilando $(PDF) con latexmk..."
	$(PDF_ENGINE) $(PDF_OPTIONS) $(TEX)

$(TEX): $(SRC) $(TEXSRC) $(MEDIA) $(TEX_TEMPLATE) $(METADATA)
	@mkdir -p $(OUTDIR)
	@echo "Generando $(TEX) con pandoc..."
	pandoc $(SRC) \
		--from markdown \
		--template=$(TEX_TEMPLATE) \
		--metadata-file=$(METADATA) \
		--toc --toc-depth=2 \
		--top-level-division=chapter \
		-o $(TEX)

clean:
	@echo "Borrando lo generado en build/ y demás archivos temporales..."
	@if [ -d build ]; then find build -type f ! -name '*.pdf' ! -name '*.tex' -exec rm -f {} +; fi
	find . -maxdepth 1 -type f ! -name 'Makefile' ! -name '*.bib' \
		! -name '*.pdf' ! -name '*.tex' ! -name '*.md' -exec rm -f {} +
	rm -rf _minted*

clean-all: clean
	@echo "Borrando TODO"
	rm -f $(PDF) $(TEX)

.PHONY: all clean clean-all
