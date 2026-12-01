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
    gradio_port = os.getenv("GRADIO_SERVER_PORT")
    env_port = os.getenv("PORT")
    port = int(gradio_port or env_port or "7860")
    print(
        f"Launching CognicWium on 0.0.0.0:{port} "
        f"(GRADIO_SERVER_PORT={gradio_port!r}, PORT={env_port!r})",
        flush=True,
    )
    uvicorn.run(app, host="0.0.0.0", port=port, log_level="info")
