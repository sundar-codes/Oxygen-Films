export interface VideoNodeReq {
  method?: string;
  url?: string;
  query?: Record<string, string | string[] | undefined>;
  headers: Record<string, string | string[] | undefined>;
  on?: (event: string, listener: (...args: unknown[]) => void) => void;
  off?: (event: string, listener: (...args: unknown[]) => void) => void;
}

export interface VideoNodeRes {
  statusCode: number;
  destroyed?: boolean;
  writableEnded?: boolean;
  setHeader: (name: string, value: string) => void;
  write: (chunk: unknown) => boolean;
  end: (data?: string | Uint8Array) => void;
  once?: (event: string, listener: () => void) => void;
}

export function handleVideoRequest(req: VideoNodeReq, res: VideoNodeRes): Promise<void>;
