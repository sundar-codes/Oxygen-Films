import { handleEnquiryRequest } from './_enquiryHandler.mjs';
import type { VideoNodeReq, VideoNodeRes } from './_videoHandler.mjs';

export default async function handler(req: VideoNodeReq, res: VideoNodeRes): Promise<void> {
  await handleEnquiryRequest(req, res);
}
