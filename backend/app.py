"""Hugging Face ZeroGPU Gradio Space entrypoint for the CognicWium FastAPI backend."""

from __future__ import annotations

import os
from collections.abc import Callable

import gradio as gr
import uvicorn

from cognicwium.main import app as fastapi_app

try:
    import spaces  # type: ignore[import-not-found]

    def gpu_decorator[F: Callable[..., str]](fn: F) -> F:
        return spaces.GPU(fn)  # type: ignore[no-any-return]
except ImportError:

    def gpu_decorator[F: Callable[..., str]](fn: F) -> F:
        return fn


@gpu_decorator
def zerogpu_health_probe() -> str:
    """Lightweight one-time ZeroGPU registration probe (no local AI models run here)."""
    return "CognicWium FastAPI backend is online (ZeroGPU Gradio Space registered)."


with gr.Blocks(title="CognicWium API") as demo:
    gr.Markdown(
        """
        # CognicWium Backend API
        FastAPI service powering the CognicWium collaborative problem-solving platform.
        - API v1: `/api/v1/overview`, `/api/v1/health`, `/api/v1/health/ready`
        - OpenAPI Docs: `/docs`
        """
    )
    status_output = gr.Textbox(
        label="ZeroGPU Space Status",
        value="CognicWium FastAPI backend is online. Click below to run ZeroGPU probe.",
    )
    probe_button = gr.Button("Verify Space Status")
    probe_button.click(fn=zerogpu_health_probe, outputs=status_output)


app = gr.mount_gradio_app(fastapi_app, demo, path="/")

if __name__ == "__main__":
    import socket
    import subprocess

    gradio_port = os.getenv("GRADIO_SERVER_PORT")
    env_port = os.getenv("PORT")
    port = int(gradio_port or env_port or "7860")
    print(
        f"Launching CognicWium on 0.0.0.0:{port} "
        f"(GRADIO_SERVER_PORT={gradio_port!r}, PORT={env_port!r})",
        flush=True,
    )
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as probe_sock:
        if probe_sock.connect_ex(("127.0.0.1", port)) == 0:
            print(f"WARNING: Port {port} already in use before uvicorn.run!", flush=True)
            for cmd in (["ps", "aux"], ["ss", "-tulpn"]):
                try:
                    out = subprocess.check_output(cmd, text=True, stderr=subprocess.STDOUT)
                    print(f"--- {' '.join(cmd)} ---\n{out}", flush=True)
                except Exception as exc:
                    print(f"Could not run {cmd}: {exc}", flush=True)
    uvicorn.run(app, host="0.0.0.0", port=port, log_level="info")
