# Ed25519 Keypair Configuration
- `jwt_private.pem`: Ed25519 Private Key (PKCS8 PEM) used to sign `EdDSA` JWTs.
- `jwt_public.pem`: Ed25519 Public Key (SubjectPublicKeyInfo PEM) used to verify incoming Bearer tokens.
- On startup, `backend/key_manager.py` automatically loads existing keys from `/home/ubuntu/.secrets/` or generates a fresh Ed25519 keypair if absent.
