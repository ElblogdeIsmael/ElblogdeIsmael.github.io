# Formulario esquemático del Parcial 2 (documento LaTeX independiente,
# sin la plantilla de apuntes del blog). Produce build/DFIN_Formulario_Parcial2.pdf
OUT = build
PDF = $(OUT)/DFIN_Formulario_Parcial2.pdf

all: $(PDF)

$(PDF): src/formulario.tex
	@mkdir -p $(OUT)
	latexmk -pdf -interaction=nonstopmode -halt-on-error -outdir=$(OUT) -jobname=DFIN_Formulario_Parcial2 src/formulario.tex

clean:
	@if [ -d $(OUT) ]; then find $(OUT) -type f ! -name '*.pdf' -exec rm -f {} +; fi

clean-all: clean
	rm -f $(PDF)

.PHONY: all clean clean-all
