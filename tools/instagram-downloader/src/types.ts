export interface ImageInfo {
  url: string;
  filename: string;
  index: number;
}

export interface DownloadResult {
  imageInfo: ImageInfo;
  filePath: string;
  error?: Error;
}

export interface DownloadOptions {
  outputDir: string;
  concurrency: number;
}
