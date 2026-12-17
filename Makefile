.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1005 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1005 demo

grafico:
	./bin/ara1005 grafico > assets/grafico.svg

serve:
	./bin/ara1005 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1005 grafico > /tmp/ara1005-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1005-grafico-check.svg
	./bin/ara1005 demo > /dev/null
	./bin/ara1005 analyze exemplo/parcelas.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
