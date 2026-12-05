import {
  handleVideoRequest,
  type VideoNodeReq,
  type VideoNodeRes,
} from './_videoHandler.mjs';

export default async function handler(req: VideoNodeReq, res: VideoNodeRes): Promise<void> {
  await handleVideoRequest(req, res);
}
