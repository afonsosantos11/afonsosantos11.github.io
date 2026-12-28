# Afonso Santos - Portfolio

Source for my one-page software engineering portfolio, published at [afonsosantos11.github.io](https://afonsosantos11.github.io).

<a href="https://afonsosantos11.github.io"><img src="assets/preview.png" alt="Preview of the Afonso Santos portfolio site" width="720"></a>

## Run locally

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Refresh the CV PDF

Requires Nix (`shell.nix` provides TeX Live).

```sh
nix-shell --run "pdflatex main.tex && pdflatex main.tex"
```

This rebuilds `main.pdf` from `main.tex`. Run `pdflatex` twice to refresh the PDF outlines.
