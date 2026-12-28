FROM debian:bookworm-slim

RUN apt-get update \
    && apt-get install -y --no-install-recommends \
        latexmk \
        texlive-fonts-recommended \
        texlive-latex-extra \
        texlive-latex-recommended \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /work

CMD ["sh", "-c", "latexmk -pdf -interaction=nonstopmode -halt-on-error main.tex && latexmk -c"]
