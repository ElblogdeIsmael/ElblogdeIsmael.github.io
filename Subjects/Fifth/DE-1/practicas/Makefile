# ==========================
# Makefile — Prácticas y Entregables de DE-1
# ==========================
#
# Compila con LuaLaTeX + Biber los entregables de casos y hackathon desde src/
# y deja los PDFs finales en build/.

OUTDIR = build
PDFS = \
	$(OUTDIR)/01-honda.pdf \
	$(OUTDIR)/01-honda-notas.pdf \
	$(OUTDIR)/01-honda-respuestas.pdf \
	$(OUTDIR)/02-unilever.pdf \
	$(OUTDIR)/02-unilever-respuestas.pdf \
	$(OUTDIR)/03-lego-respuestas.pdf \
	$(OUTDIR)/04-celler-can-roca.pdf \
	$(OUTDIR)/04-celler-can-roca-respuestas.pdf \
	$(OUTDIR)/05-aldi-respuestas.pdf \
	$(OUTDIR)/06-uber-respuestas.pdf \
	$(OUTDIR)/hackathon-puleva-health.pdf

LATEXMK_LUA = latexmk -lualatex -interaction=nonstopmode -halt-on-error

all: $(PDFS)

$(OUTDIR)/01-honda.pdf: src/01-honda/main.tex
	@mkdir -p $(OUTDIR)/_tmp_honda
	cd src/01-honda && TEXINPUTS=".:../comun//:$$TEXINPUTS" $(LATEXMK_LUA) -outdir=../../$(OUTDIR)/_tmp_honda main.tex
	cp $(OUTDIR)/_tmp_honda/main.pdf $@

$(OUTDIR)/01-honda-notas.pdf: src/01-honda/notas.tex src/01-honda/main.tex
	@mkdir -p $(OUTDIR)/_tmp_honda
	cd src/01-honda && TEXINPUTS=".:../comun//:$$TEXINPUTS" $(LATEXMK_LUA) -outdir=../../$(OUTDIR)/_tmp_honda notas.tex
	cp $(OUTDIR)/_tmp_honda/notas.pdf $@

$(OUTDIR)/01-honda-respuestas.pdf: src/01-honda/respuestas.tex
	@mkdir -p $(OUTDIR)/_tmp_honda
	cd src/01-honda && TEXINPUTS=".:../comun//:$$TEXINPUTS" $(LATEXMK_LUA) -outdir=../../$(OUTDIR)/_tmp_honda respuestas.tex
	cp $(OUTDIR)/_tmp_honda/respuestas.pdf $@

$(OUTDIR)/02-unilever.pdf: src/02-unilever/main.tex
	@mkdir -p $(OUTDIR)/_tmp_unilever
	cd src/02-unilever && TEXINPUTS=".:../comun//:$$TEXINPUTS" $(LATEXMK_LUA) -outdir=../../$(OUTDIR)/_tmp_unilever main.tex
	cp $(OUTDIR)/_tmp_unilever/main.pdf $@

$(OUTDIR)/02-unilever-respuestas.pdf: src/02-unilever/respuestas.tex
	@mkdir -p $(OUTDIR)/_tmp_unilever
	cd src/02-unilever && TEXINPUTS=".:../comun//:$$TEXINPUTS" $(LATEXMK_LUA) -outdir=../../$(OUTDIR)/_tmp_unilever respuestas.tex
	cp $(OUTDIR)/_tmp_unilever/respuestas.pdf $@

$(OUTDIR)/03-lego-respuestas.pdf: src/03-lego/respuestas.tex
	@mkdir -p $(OUTDIR)/_tmp_lego
	cd src/03-lego && TEXINPUTS=".:../comun//:$$TEXINPUTS" $(LATEXMK_LUA) -outdir=../../$(OUTDIR)/_tmp_lego respuestas.tex
	cp $(OUTDIR)/_tmp_lego/respuestas.pdf $@

$(OUTDIR)/04-celler-can-roca.pdf: src/04-celler-can-roca/main.tex
	@mkdir -p $(OUTDIR)/_tmp_roca
	cd src/04-celler-can-roca && TEXINPUTS=".:../comun//:$$TEXINPUTS" $(LATEXMK_LUA) -outdir=../../$(OUTDIR)/_tmp_roca main.tex
	cp $(OUTDIR)/_tmp_roca/main.pdf $@

$(OUTDIR)/04-celler-can-roca-respuestas.pdf: src/04-celler-can-roca/respuestas.tex
	@mkdir -p $(OUTDIR)/_tmp_roca
	cd src/04-celler-can-roca && TEXINPUTS=".:../comun//:$$TEXINPUTS" $(LATEXMK_LUA) -outdir=../../$(OUTDIR)/_tmp_roca respuestas.tex
	cp $(OUTDIR)/_tmp_roca/respuestas.pdf $@

$(OUTDIR)/05-aldi-respuestas.pdf: src/05-aldi/respuestas.tex
	@mkdir -p $(OUTDIR)/_tmp_aldi
	cd src/05-aldi && TEXINPUTS=".:../comun//:$$TEXINPUTS" $(LATEXMK_LUA) -outdir=../../$(OUTDIR)/_tmp_aldi respuestas.tex
	cp $(OUTDIR)/_tmp_aldi/respuestas.pdf $@

$(OUTDIR)/06-uber-respuestas.pdf: src/06-uber/respuestas.tex
	@mkdir -p $(OUTDIR)/_tmp_uber
	cd src/06-uber && TEXINPUTS=".:../comun//:$$TEXINPUTS" $(LATEXMK_LUA) -outdir=../../$(OUTDIR)/_tmp_uber respuestas.tex
	cp $(OUTDIR)/_tmp_uber/respuestas.pdf $@

$(OUTDIR)/hackathon-puleva-health.pdf: src/hackathon-puleva-health/main.tex
	@mkdir -p $(OUTDIR)/_tmp_puleva
	cd src/hackathon-puleva-health && $(LATEXMK_LUA) -outdir=../../$(OUTDIR)/_tmp_puleva main.tex
	cp $(OUTDIR)/_tmp_puleva/main.pdf $@

clean:
	rm -rf $(OUTDIR)/_tmp_*

clean-all: clean
	rm -f $(PDFS)

.PHONY: all clean clean-all
