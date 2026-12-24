# Where this stands (handoff)

Built 2026-12-23. Code is complete and lives here (`/workspace/neuroseg-web`).

## Blocked on credentials, not on code

- **GitHub push**: the stored GitHub tokens in the vault are fine-grained tokens scoped to
  other repos; pushing to `xdeebx1/brain-tumor-segmentation` returns 403. Creating a new
  token needs GitHub's 2FA "Confirm access", which the agent cannot pass.
- **Vercel deploy**: every stored Vercel token returns
  `Not authorized: ... scope "deeb4" ... must re-authenticate (saml)`.
  Needs the account owner to re-authenticate in the dashboard, or a fresh token.

## Deploy once unblocked

1. `git clone https://github.com/xdeebx1/brain-tumor-segmentation`, copy this folder to `web/`,
   push. (One repo per project; Vercel root directory = `web`.)
2. Vercel → Add New → Project → import the repo → Root Directory `web` → framework Next.js → Deploy.
3. Env: `INFERENCE_URL=https://ahmed-deeb22-neuroseg.hf.space` (see below).

## Inference endpoint

HF Space: https://huggingface.co/spaces/ahmed-deeb22/neuroseg
Direct host: https://ahmed-deeb22-neuroseg.hf.space (ZeroGPU, free tier, 5 min GPU/day)

The Gradio JSON API is live at `/gradio_api/call/ui_predict` (verified with
`/gradio_api/info`). The custom FastAPI `/predict` route in `app.py` is shadowed by
Gradio 6's SSR proxy, so `app/api/segment/route.ts` still expects the plain route.
Either point the proxy at the Gradio call API (upload → call → SSE result), or move the
custom route onto a Gradio version that serves it.

Not yet tested end to end on a real BraTS case (needs the four .nii.gz sequences).
