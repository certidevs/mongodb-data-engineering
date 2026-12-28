import sys
import zipfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

import datos.descargar as descargar  # noqa: E402


def test_la_url_apunta_al_zip_del_certificado():
    assert descargar.URL.startswith("https://files.certidevs.com/downloads/")
    assert descargar.URL.endswith("/brujula-mongodb.zip")


def test_descomprime_el_zip_y_deja_el_compose_en_la_raiz(tmp_path, monkeypatch):
    datos_dir = tmp_path / "datos"
    datos_dir.mkdir()
    monkeypatch.setattr(descargar, "AQUI", datos_dir)
    monkeypatch.setattr(descargar, "RAIZ", tmp_path)
    monkeypatch.setattr(descargar, "ZIP", datos_dir / "brujula-mongodb.zip")

    with zipfile.ZipFile(descargar.ZIP, "w") as archivo:
        for nombre in descargar.FICHEROS:
            archivo.writestr(f"brujula-mongodb/datos/{nombre}", "contenido")
        archivo.writestr("brujula-mongodb/compose.yaml", "services: {}")
        archivo.writestr("brujula-mongodb/LEEME.txt", "Brújula")

    descargar.descomprimir()

    for nombre in descargar.FICHEROS:
        assert (datos_dir / nombre).read_text(encoding="utf-8") == "contenido"
    assert (tmp_path / "compose.yaml").exists()
    assert (datos_dir / "LEEME.txt").exists()
