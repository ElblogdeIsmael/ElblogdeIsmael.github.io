# ==========================
# Makefile — Guías y Resúmenes de Derecho Fiscal (FIS)
# ==========================
#
# Los PDFs de build/ provienen de fuentes HTML impresas con Chrome headless
# (repaso_express.html completo; apartado_1_8_tema1_test.html y notas_repaso.html
# como anexos de la guía de estudio, cuya base original de 31 págs. y la hoja
# de ruta del Código carecen de fuente reconstruible en el repositorio).

OUTDIR = build
PDFS = \
	$(OUTDIR)/guia-estudio-primer-parcial.pdf \
	$(OUTDIR)/hoja-de-ruta-codigo-primer-parcial.pdf \
	$(OUTDIR)/repaso-express-primer-parcial.pdf

all: $(PDFS)
	@for p in $(PDFS); do pdfinfo "$$p" >/dev/null || exit 1; done
	@echo "PDFs de resumen FIS verificados correctamente."

repaso: src/repaso_express.html
	@mkdir -p $(OUTDIR)
	google-chrome --headless --disable-gpu --no-pdf-header-footer \
		--print-to-pdf=$(OUTDIR)/repaso-express-primer-parcial.pdf $<

clean:
	@echo "Sin temporales que limpiar en FIS/resumen."

clean-all: clean

.PHONY: all repaso clean clean-all
