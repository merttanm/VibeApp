import { apiClient } from './client';
import type {
  SignedUploadUrl,
  SignedUploadUrlRequest,
} from '../types/upload';

export const uploadApi = {
  createPhotoUploadUrl: (payload: SignedUploadUrlRequest) =>
    apiClient.post<SignedUploadUrl>('/uploads/photos/signed-url', payload),

  uploadToSignedUrl: (
    signedUrl: SignedUploadUrl,
    body: RequestInit['body'],
    contentType: string,
  ) =>
    apiClient.putExternal<void>(signedUrl.uploadUrl, body, {
      'Content-Type': contentType,
    }),

  confirmPhotoUpload: (uploadId: string) =>
    apiClient.post<{ photoUrl: string }>(`/uploads/photos/${uploadId}/confirm`),
};
