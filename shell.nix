{ pkgs ? import <nixpkgs> {} }:
let
  # scheme-medium covers the base packages; these three provide titlesec,
  # enumitem, and fullpage.sty used by main.tex.
  tex = pkgs.texlive.combine {
    inherit (pkgs.texlive) scheme-medium titlesec enumitem preprint;
  };
in
pkgs.mkShell {
  packages = [ tex ];
}
