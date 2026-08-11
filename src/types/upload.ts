export type SignedUploadUrlRequest = {
  fileName: string;
  contentType: string;
  fileSize: number;
};

export type SignedUploadUrl = {
  uploadId: string;
  uploadUrl: string;
  publicUrl: string;
  objectKey: string;
  expiresAt: string;
};
