# Makefile para compilar todos los proyectos de Quinto (Fifth)

SUBJECTS = \
	CE/libro \
	DE-1/casos \
	DE-1/practicas \
	DFIN/libro \
	DFIN/resumen/parcial1 \
	DFIN/resumen/parcial2 \
	DFIN/resumen/formulario1 \
	DFIN/casos \
	FIS/libro \
	FIS/casos \
	FIS/resumen \
	NPI/libro \
	PL/libro \
	PL/resumen \
	PL/casos \
	VC/libro \
	VC/casos

.PHONY: all clean clean-all $(SUBJECTS) $(addprefix clean-,$(SUBJECTS))

all: $(SUBJECTS)
	@echo "Todos los apuntes de Quinto compilados correctamente."

$(SUBJECTS):
	@echo "Compilando $@..."
	@$(MAKE) -C $@ all

clean: $(addprefix clean-,$(SUBJECTS))
	@echo "Limpieza de archivos temporales completada."

clean-all:
	@for dir in $(SUBJECTS); do \
		echo "Limpiando todo en $$dir..."; \
		$(MAKE) -C $$dir clean-all; \
	done

$(addprefix clean-,$(SUBJECTS)): clean-%:
	@echo "Limpiando $*..."
	@$(MAKE) -C $* clean
