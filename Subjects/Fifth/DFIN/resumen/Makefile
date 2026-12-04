# Makefile — Resúmenes y Formularios de Dirección Financiera (DFIN)

SUBDIRS = parcial1 parcial2 formulario1 formulario2

.PHONY: all clean clean-all $(SUBDIRS)

all: $(SUBDIRS)

$(SUBDIRS):
	@$(MAKE) -C $@ all

clean:
	@for d in $(SUBDIRS); do $(MAKE) -C $$d clean; done

clean-all:
	@for d in $(SUBDIRS); do $(MAKE) -C $$d clean-all; done
