import { apiClient } from '@/shared/api/client';
import { getAccommodationService } from '@/shared/api/generated/accommodations/accommodations';

export const accommodationsApi = getAccommodationService(apiClient);

export const accommodationsRequestOptions = {
  baseURL: (apiClient.defaults.baseURL ?? '').replace(/\/api\/?$/, ''),
};
