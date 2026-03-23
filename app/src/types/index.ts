export type Job = {
  jobId: string;
  url: string;
  mediaType: string;
  resolution: string;
  includeSubs: boolean;
  embedThumbnail: boolean;
  status: string;
  progress: number;
  createdAt: string;
};
