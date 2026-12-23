# NeuroSeg — brain tumour segmentation front end

Next.js front end for the nnU-Net BraTS 2021 model in
[`xdeebx1/brain-tumor-segmentation`](https://github.com/xdeebx1/brain-tumor-segmentation).

Five screens: home, new case (upload), result viewer, cases list, about the model.
Arabic (RTL) by default with an English switch.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
```

## Inference server

The model is a 3D PyTorch network; it does not run in the browser. This app posts the
four sequences to a small inference service and shows what comes back.

```bash
INFERENCE_URL=https://<space-host>      # base URL of the inference service
INFERENCE_TOKEN=<optional bearer>       # only if the service asks for one
```

The route `POST /api/segment` forwards the multipart upload to `${INFERENCE_URL}/predict`
and expects JSON back. With `INFERENCE_URL` unset the app stays in a clearly-labelled
"server not connected" state: the run button is disabled and no results are invented.

## The sample case

`/case/BraTS2021_00211` shows a real BraTS 2021 case with the scores measured against the
expert mask (WT 0.991 / TC 0.991 / ET 0.974). The volumes on that screen are illustrative;
a live case computes them from its own mask.

## Licence

The model weights are CC BY-NC-4.0 (non-commercial) and the BraTS 2021 data has its own
terms: cite the challenge papers and Synapse ID `syn25829067`.
