# ==========================
# Makefile — Guías y Resúmenes de Derecho Fiscal (FIS)
# ==========================
#
# Compila el resumen completo de la Convocatoria Ordinaria (FIS_Resumen.pdf)
# y la hoja de ruta imprimible del Código (FIS_Hoja_Ruta_Codigo.pdf), además
# de verificar los PDFs existentes del Parcial 1 en build/.

PROJECT = FIS_Resumen
TEMPLATE_DIR = ../../../../extraFiles

TEX_TEMPLATE = $(TEMPLATE_DIR)/preambulos_oficiales/estilo.latex
METADATA = $(TEMPLATE_DIR)/preambulos_oficiales/metadata.yaml

export TEXINPUTS := .:$(TEMPLATE_DIR)//:$(TEXINPUTS)

SRC = $(shell find src -path src/tex -prune -o -name '*.md' -print | sort)
TEXSRC = $(shell find src -name '*.tex')
MEDIA = $(wildcard media/*)

OUTDIR = build
PDF = $(OUTDIR)/$(PROJECT).pdf
TEX = $(OUTDIR)/$(PROJECT).tex
HOJA_PDF = $(OUTDIR)/FIS_Hoja_Ruta_Codigo.pdf
HOJA_TEX = src/tex/hoja_ruta_codigo.tex

PARCIAL1_PDFS = \
	$(OUTDIR)/guia-estudio-primer-parcial.pdf \
	$(OUTDIR)/hoja-de-ruta-codigo-primer-parcial.pdf \
	$(OUTDIR)/repaso-express-primer-parcial.pdf

PDF_ENGINE = latexmk
PDF_OPTIONS = -pdf -shell-escape -outdir=$(OUTDIR)

all: $(PDF) $(HOJA_PDF) $(PARCIAL1_PDFS)
	@for p in $(PARCIAL1_PDFS); do pdfinfo "$$p" >/dev/null || exit 1; done
	@echo "PDFs de resumen FIS compilados y verificados correctamente."

$(PDF): $(TEX)
	@echo "Compilando $(PDF) con latexmk..."
	$(PDF_ENGINE) $(PDF_OPTIONS) $(TEX)

$(TEX): $(SRC) $(MEDIA) $(TEX_TEMPLATE) $(METADATA)
	@mkdir -p $(OUTDIR)
	@echo "Generando $(TEX) con pandoc..."
	pandoc $(SRC) \
		--from markdown \
		--template=$(TEX_TEMPLATE) \
		--metadata-file=$(METADATA) \
		--toc --toc-depth=2 \
		--top-level-division=chapter \
		-o $(TEX)

$(HOJA_PDF): $(HOJA_TEX)
	@mkdir -p $(OUTDIR)
	@echo "Compilando $(HOJA_PDF) con latexmk..."
	latexmk -pdf -interaction=nonstopmode -halt-on-error -outdir=$(OUTDIR) -jobname=FIS_Hoja_Ruta_Codigo $(HOJA_TEX)

repaso: src/repaso_express.html
	@mkdir -p $(OUTDIR)
	google-chrome --headless --disable-gpu --no-pdf-header-footer \
		--print-to-pdf=$(OUTDIR)/repaso-express-primer-parcial.pdf $<

clean:
	@echo "Borrando temporales de compilación en FIS/resumen..."
	@if [ -d $(OUTDIR) ]; then find $(OUTDIR) -type f ! -name '*.pdf' ! -name '*.tex' -exec rm -f {} +; fi
	find . -maxdepth 1 -type f ! -name 'Makefile' ! -name '*.bib' \
		! -name '*.pdf' ! -name '*.tex' ! -name '*.md' -exec rm -f {} +
	rm -rf _minted*

clean-all: clean
	rm -f $(PDF) $(TEX) $(HOJA_PDF)

.PHONY: all repaso clean clean-all
