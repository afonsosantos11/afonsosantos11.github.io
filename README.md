# Afonso Santos - Portfolio

Source for my one-page software engineering portfolio, published at [afonsosantos11.github.io](https://afonsosantos11.github.io).

<a href="https://afonsosantos11.github.io"><img src="assets/preview.png" alt="Preview of the Afonso Santos portfolio site" width="720"></a>

## Run locally

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Refresh the CV PDF

`main.pdf` is built from `main.tex`. GitHub Actions rebuilds and commits it automatically when `main.tex` changes. To run the workflow manually, use **Actions → Build CV PDF → Run workflow**.

To build locally with Docker:

```sh
docker build -t portfolio-cv .
docker run --rm -v "$PWD":/work portfolio-cv
```

This updates `main.pdf` in the repository.
