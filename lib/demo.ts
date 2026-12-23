// The one case we can show without an inference server: BraTS2021_00211,
// measured against the expert mask in the model repo (metrics.json).
// Dice/IoU are the real measured values; volumes are illustrative.

export type RegionKey = 'wt' | 'tc' | 'et';

export const DEMO_ID = 'BraTS2021_00211';

export const demo = {
  id: DEMO_ID,
  isDemo: true,
  seconds: 1.4,
  size: '240×240×155',
  slice: { index: 93, total: 155 },
  images: {
    pred: '/00211-pred.png',
    gt: '/00211-gt.png',
    cmp: '/00211-cmp.png',
  },
  volumes: { wt: 90.1, tc: 21.7, et: 12.9 },
  scores: {
    wt: { dice: 0.9913, iou: 0.9827 },
    tc: { dice: 0.9908, iou: 0.9817 },
    et: { dice: 0.9741, iou: 0.9494 },
  },
};

export type CaseRow = {
  id: string;
  date: string;
  dateEn: string;
  thumb: string;
  dice: { wt: number; tc: number; et: number };
  status: 'done' | 'partial' | 'running' | 'demo';
  demo?: boolean;
};

export const sampleRows: CaseRow[] = [
  { id: 'BraTS2021_00211', date: '٢٣ ديسمبر · ٢٢:١٤', dateEn: 'Dec 23 · 22:14', thumb: '/00211-pred.png', dice: { wt: 0.991, tc: 0.991, et: 0.974 }, status: 'demo', demo: true },
  { id: 'BraTS2021_00000', date: '٢٣ ديسمبر · ٢٢:١١', dateEn: 'Dec 23 · 22:11', thumb: '/00000-pred.png', dice: { wt: 0.959, tc: 0.981, et: 0.962 }, status: 'demo', demo: true },
  { id: 'BraTS2021_01237', date: '٢٣ ديسمبر · ٢٢:٠٩', dateEn: 'Dec 23 · 22:09', thumb: '/01237-pred.png', dice: { wt: 0.886, tc: 0.870, et: 0.806 }, status: 'demo', demo: true },
  { id: 'BraTS2021_00597', date: '٢٣ ديسمبر · ٢٢:٠٧', dateEn: 'Dec 23 · 22:07', thumb: '/00597-pred.png', dice: { wt: 0.957, tc: 0, et: 0 }, status: 'demo', demo: true },
];

export const modelMean = { wt: 0.951, tc: 0.897, et: 0.821 };
