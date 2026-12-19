from pathlib import Path
from cryptography.hazmat.primitives.asymmetric import ed25519
from cryptography.hazmat.primitives import serialization

SECRETS_DIR = Path("/home/ubuntu/.secrets")
PRIV_PATH = SECRETS_DIR / "jwt_private.pem"
PUB_PATH = SECRETS_DIR / "jwt_public.pem"

def ensure_ed25519_keys():
    SECRETS_DIR.mkdir(parents=True, exist_ok=True)
    if not PRIV_PATH.exists() or not PUB_PATH.exists():
        priv = ed25519.Ed25519PrivateKey.generate()
        pub = priv.public_key()
        PRIV_PATH.write_bytes(priv.private_bytes(
            serialization.Encoding.PEM,
            serialization.PrivateFormat.PKCS8,
            serialization.NoEncryption()
        ))
        PUB_PATH.write_bytes(pub.public_bytes(
            serialization.Encoding.PEM,
            serialization.PublicFormat.SubjectPublicKeyInfo
        ))
    return PRIV_PATH.read_bytes(), PUB_PATH.read_bytes()
