"""Proba 3: metapodatak o poreklu (C2PA) i lista poverenja.

Alat: c2pa-python (biblioteka na kojoj radi i c2patool). Fotografija se potpise
sopstvenim, nepoznatim sertifikatom, pa se ista fotografija proverava u pet
situacija. Zvanicna lista poverenja preuzima se sa repozitorijuma C2PA.
"""
import datetime as dt, io, json, sys, tempfile, time, urllib.request
from pathlib import Path
from cryptography import x509
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import ec
from cryptography.x509.oid import ExtendedKeyUsageOID, NameOID
from PIL import Image
import c2pa
from fotografije import ucitaj

LISTA = "https://raw.githubusercontent.com/c2pa-org/conformance-public/main/trust-list/C2PA-TRUST-LIST.pem"
EKU = "1.3.6.1.4.1.62558.2.1\n1.3.6.1.5.5.7.3.4\n1.3.6.1.5.5.7.3.36"


def sertifikat(ime, izdaje=None, je_ca=False):
    kljuc = ec.generate_private_key(ec.SECP256R1())
    subj = x509.Name([x509.NameAttribute(NameOID.COMMON_NAME, ime),
                      x509.NameAttribute(NameOID.ORGANIZATION_NAME, "Proba za kurs, nije stvarna organizacija")])
    izd_ime, izd_kljuc = (subj, kljuc) if izdaje is None else (izdaje[0].subject, izdaje[1])
    sada = dt.datetime.now(dt.timezone.utc)
    g = (x509.CertificateBuilder().subject_name(subj).issuer_name(izd_ime).public_key(kljuc.public_key())
         .serial_number(x509.random_serial_number()).not_valid_before(sada - dt.timedelta(days=1))
         .not_valid_after(sada + dt.timedelta(days=30))
         .add_extension(x509.BasicConstraints(ca=je_ca, path_length=None), critical=True)
         .add_extension(x509.SubjectKeyIdentifier.from_public_key(kljuc.public_key()), critical=False)
         .add_extension(x509.AuthorityKeyIdentifier.from_issuer_public_key(izd_kljuc.public_key()), critical=False)
         .add_extension(x509.KeyUsage(not je_ca, False, False, False, False, je_ca, je_ca, False, False), critical=True))
    if not je_ca:
        g = g.add_extension(x509.ExtendedKeyUsage([ExtendedKeyUsageOID.EMAIL_PROTECTION]), critical=False)
    return g.sign(izd_kljuc, hashes.SHA256()), kljuc


def pem(c): return c.public_bytes(serialization.Encoding.PEM).decode()


def procitaj(putanja, sidra=None):
    """Vraca (stanje, kodovi gresaka). Stanje: Trusted, Valid, Invalid ili 'nema zapisa'."""
    kontekst = None
    if sidra:
        kontekst = c2pa.Context.from_dict({"trust": {"trust_anchors": sidra, "trust_config": EKU},
                                           "verify": {"verify_trust": True}})
    try:
        r = c2pa.Reader(str(putanja), context=kontekst) if kontekst else c2pa.Reader(str(putanja))
    except Exception as e:
        return "nema zapisa", [type(e).__name__ + ": " + str(e)[:80]]
    j = json.loads(r.json())
    g = j.get("validation_results", {}).get("activeManifest", {}).get("failure", [])
    return j.get("validation_state"), [x["code"] for x in g]


def main():
    d = Path(tempfile.mkdtemp())
    Image.fromarray(ucitaj()["coffee"]).save(d / "original.jpg", quality=95)
    ca, ca_k = sertifikat("Probni CA", je_ca=True)
    leaf, leaf_k = sertifikat("Probni fotoaparat", (ca, ca_k))
    k = leaf_k.private_bytes(serialization.Encoding.PEM, serialization.PrivateFormat.PKCS8, serialization.NoEncryption()).decode()
    potpisnik = c2pa.Signer.from_info(c2pa.C2paSignerInfo("es256", (pem(leaf) + pem(ca)).encode(), k.encode(), None))
    manifest = {"claim_generator_info": [{"name": "proba-alata", "version": "1.0"}], "title": "coffee.jpg", "format": "image/jpeg",
                "assertions": [{"label": "c2pa.actions.v2", "data": {"actions": [{"action": "c2pa.created",
                    "digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/digitalCapture"}]}}]}
    c2pa.Builder(manifest).sign_file(d / "original.jpg", d / "potpisano.jpg", potpisnik)

    # izmena jednog bajta u podacima slike, zapis ostaje u fajlu
    b = bytearray((d / "potpisano.jpg").read_bytes()); i = len(b) - 2000; b[i] ^= 0x01
    (d / "izmenjeno.jpg").write_bytes(b)
    # ponovno cuvanje: ono sto uradi vecina drustvenih mreza ili snimak ekrana
    Image.open(d / "potpisano.jpg").save(d / "sacuvano.jpg", quality=90)

    try:
        zvanicna = urllib.request.urlopen(LISTA, timeout=30).read().decode()
    except Exception as e:
        zvanicna = Path(sys.argv[1]).read_text() if len(sys.argv) > 1 else None
    rez = {"c2pa_python": c2pa.version("c2pa-python"), "c2pa_rs": c2pa.sdk_version(),
           "sertifikata_na_zvanicnoj_listi": zvanicna.count("BEGIN CERTIFICATE") if zvanicna else None, "slucajevi": []}
    for opis, fajl, sidra in [
        ("potpisano, bez liste poverenja", "potpisano.jpg", None),
        ("potpisano, zvanicna lista C2PA", "potpisano.jpg", zvanicna),
        ("potpisano, probni CA dodat na listu", "potpisano.jpg", pem(ca)),
        ("izmenjen jedan bajt slike", "izmenjeno.jpg", pem(ca)),
        ("ponovo sacuvano kao JPEG", "sacuvano.jpg", pem(ca)),
    ]:
        stanje, kodovi = procitaj(d / fajl, sidra)
        rez["slucajevi"].append({"slucaj": opis, "stanje": stanje, "kodovi": kodovi})
    rez["bajtova_bez_zapisa"] = (d / "original.jpg").stat().st_size
    rez["bajtova_sa_zapisom"] = (d / "potpisano.jpg").stat().st_size
    t = time.perf_counter()
    for _ in range(50): procitaj(d / "potpisano.jpg", pem(ca))
    rez["ms_po_proveri"] = round(1000 * (time.perf_counter() - t) / 50, 1)
    return rez


if __name__ == "__main__":
    print(json.dumps(main(), ensure_ascii=False, indent=1))
