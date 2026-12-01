# Makefile para compilar todos los proyectos de Quinto (Fifth)

SUBJECTS = CE DE-1 DFIN DFIN/libro DFIN/parcial1 DFIN/parcial2 DFIN/problemas1 DFIN/formulario1 FIS NPI PL VC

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
