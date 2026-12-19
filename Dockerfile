FROM ubuntu:24.04

ENV DEBIAN_FRONTEND=noninteractive \
    HOME=/home/ubuntu \
    PYTHONUNBUFFERED=1

RUN apt-get update && apt-get install -y \
    python3 python3-pip python3-venv nodejs npm curl git tmux nginx \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /home/ubuntu/app
COPY . .

RUN python3 -m venv /home/ubuntu/.venv && \
    /home/ubuntu/.venv/bin/pip install --no-cache-dir -r requirements.txt

EXPOSE 8095 8350 8766
CMD ["/home/ubuntu/.venv/bin/python", "backend/agent_platform.py"]
